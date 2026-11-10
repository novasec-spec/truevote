import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  Voter, Candidate, Party, Position, Election, Block, VoteRecord, Geography, AuditLogEntry, CandidateStatus,
} from '../types'
import { seedGeography, seedParties, seedPositions, seedCandidates, seedVoters, seedAdmin, seedElection } from '../lib/seed'
import { sha256, genId, receiptCode } from '../lib/crypto'

const GENESIS_HASH = '0'.repeat(64)

interface State {
  geo: Geography
  parties: Party[]
  positions: Position[]
  candidates: Candidate[]
  voters: Voter[]
  election: Election
  blocks: Block[]
  votes: VoteRecord[]
  auditLogs: AuditLogEntry[]
  currentUserId: string | null

  // auth
  login: (nationalId: string, password: string) => { ok: boolean; error?: string }
  logout: () => void
  registerVoter: (data: Omit<Voter, 'id' | 'status' | 'role' | 'hasVoted' | 'createdAt'>) => { ok: boolean; error?: string }
  currentUser: () => Voter | null

  // voting
  castVote: (choices: { positionId: string; candidateId: string }[]) => Promise<{ ok: boolean; error?: string; receipt?: VoteRecord }>
  verifyReceipt: (code: string) => VoteRecord | null
  verifyChainIntegrity: () => Promise<boolean>

  // admin: candidates
  addCandidate: (c: Omit<Candidate, 'id' | 'votes' | 'createdAt'>) => void
  updateCandidate: (id: string, patch: Partial<Candidate>) => void
  removeCandidate: (id: string) => void
  setCandidateStatus: (id: string, status: CandidateStatus) => void

  // admin: voters
  setVoterStatus: (id: string, status: Voter['status']) => void

  // admin: election/results
  setElectionStatus: (status: Election['status']) => void
  publishResults: () => void
  freezeResults: () => void

  addAudit: (actor: string, action: string, target: string) => void
  resetMockData: () => void
}

function freshState() {
  const geo = seedGeography()
  return {
    geo,
    parties: seedParties,
    positions: seedPositions,
    candidates: seedCandidates(),
    voters: [seedAdmin, ...seedVoters(geo)],
    election: seedElection(),
    blocks: [] as Block[],
    votes: [] as VoteRecord[],
    auditLogs: [] as AuditLogEntry[],
    currentUserId: null as string | null,
  }
}

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      ...freshState(),

      currentUser: () => get().voters.find((v) => v.id === get().currentUserId) ?? null,

      login: (nationalId, password) => {
        const v = get().voters.find((v) => v.nationalId.toLowerCase() === nationalId.trim().toLowerCase())
        if (!v) return { ok: false, error: 'AUTH_001: No account found for that National ID.' }
        if (v.password !== password) return { ok: false, error: 'AUTH_001: Invalid credentials.' }
        if (v.status === 'rejected') return { ok: false, error: 'AUTH_002: This account has been rejected. Contact support.' }
        set({ currentUserId: v.id })
        get().addAudit(v.fullName, 'LOGIN', v.id)
        return { ok: true }
      },

      logout: () => set({ currentUserId: null }),

      registerVoter: (data) => {
        const exists = get().voters.some((v) => v.nationalId === data.nationalId || v.email === data.email)
        if (exists) return { ok: false, error: 'REG_001: This National ID or email is already registered.' }
        const voter: Voter = {
          ...data,
          id: genId('voter'),
          status: 'approved', // auto-approve in this mock build so the demo flow is unblocked
          role: 'voter',
          hasVoted: {},
          createdAt: Date.now(),
        }
        set((s) => ({ voters: [...s.voters, voter] }))
        get().addAudit(voter.fullName, 'REGISTER', voter.id)
        return { ok: true }
      },

      castVote: async (choices) => {
        const user = get().currentUser()
        const election = get().election
        if (!user) return { ok: false, error: 'AUTH_001: You must be logged in to vote.' }
        if (election.status !== 'open') return { ok: false, error: 'VOTE_002: Polls are not currently open.' }
        if (user.hasVoted[election.id]) return { ok: false, error: 'VOTE_001: You have already voted in this election.' }
        if (choices.length === 0) return { ok: false, error: 'VOTE_003: No choices submitted.' }

        const salt = genId('salt')
        const voterHash = await sha256(`${user.id}:${salt}`)
        const choicesHash = await sha256(JSON.stringify(choices))
        const blocks = get().blocks
        const previousHash = blocks.length ? blocks[blocks.length - 1].hash : GENESIS_HASH
        const index = blocks.length
        const timestamp = Date.now()
        const hash = await sha256(`${index}:${timestamp}:${voterHash}:${choicesHash}:${previousHash}`)
        const block: Block = { index, timestamp, voterHash, choicesHash, previousHash, hash }

        const vote: VoteRecord = {
          id: genId('vote'),
          voterHash,
          electionId: election.id,
          choices,
          blockIndex: index,
          blockHash: hash,
          timestamp,
          receiptCode: receiptCode(),
        }

        set((s) => ({
          blocks: [...s.blocks, block],
          votes: [...s.votes, vote],
          candidates: s.candidates.map((c) => {
            const picked = choices.find((ch) => ch.candidateId === c.id)
            return picked ? { ...c, votes: c.votes + 1 } : c
          }),
          voters: s.voters.map((v) => (v.id === user.id ? { ...v, hasVoted: { ...v.hasVoted, [election.id]: true } } : v)),
        }))
        get().addAudit(user.fullName, 'CAST_VOTE', vote.receiptCode)
        return { ok: true, receipt: vote }
      },

      verifyReceipt: (code) => get().votes.find((v) => v.receiptCode.toUpperCase() === code.trim().toUpperCase()) ?? null,

      verifyChainIntegrity: async () => {
        const blocks = get().blocks
        let prev = GENESIS_HASH
        for (const b of blocks) {
          if (b.previousHash !== prev) return false
          const recomputed = await sha256(`${b.index}:${b.timestamp}:${b.voterHash}:${b.choicesHash}:${b.previousHash}`)
          if (recomputed !== b.hash) return false
          prev = b.hash
        }
        return true
      },

      addCandidate: (c) => {
        const candidate: Candidate = { ...c, id: genId('cand'), votes: 0, createdAt: Date.now() }
        set((s) => ({ candidates: [...s.candidates, candidate] }))
        get().addAudit('Admin', 'ADD_CANDIDATE', candidate.name)
      },
      updateCandidate: (id, patch) => {
        set((s) => ({ candidates: s.candidates.map((c) => (c.id === id ? { ...c, ...patch } : c)) }))
        get().addAudit('Admin', 'EDIT_CANDIDATE', id)
      },
      removeCandidate: (id) => {
        set((s) => ({ candidates: s.candidates.filter((c) => c.id !== id) }))
        get().addAudit('Admin', 'REMOVE_CANDIDATE', id)
      },
      setCandidateStatus: (id, status) => {
        set((s) => ({ candidates: s.candidates.map((c) => (c.id === id ? { ...c, status } : c)) }))
        get().addAudit('Admin', `SET_CANDIDATE_${status.toUpperCase()}`, id)
      },

      setVoterStatus: (id, status) => {
        set((s) => ({ voters: s.voters.map((v) => (v.id === id ? { ...v, status } : v)) }))
        get().addAudit('Admin', `SET_VOTER_${status.toUpperCase()}`, id)
      },

      setElectionStatus: (status) => {
        set((s) => ({ election: { ...s.election, status } }))
        get().addAudit('Admin', 'SET_ELECTION_STATUS', status)
      },
      publishResults: () => {
        set((s) => ({ election: { ...s.election, resultsPublished: true } }))
        get().addAudit('Admin', 'PUBLISH_RESULTS', get().election.id)
      },
      freezeResults: () => {
        set((s) => ({ election: { ...s.election, status: 'certified' } }))
        get().addAudit('Admin', 'CERTIFY_RESULTS', get().election.id)
      },

      addAudit: (actor, action, target) => {
        const entry: AuditLogEntry = { id: genId('log'), actor, action, target, timestamp: Date.now() }
        set((s) => ({ auditLogs: [entry, ...s.auditLogs].slice(0, 500) }))
      },

      resetMockData: () => set(freshState()),
    }),
    { name: 'truevote-store-v1' }
  )
)
