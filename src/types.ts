export type Role = 'voter' | 'admin' | 'observer' | 'auditor'
export type CandidateStatus = 'draft' | 'approved' | 'disqualified'
export type VoterStatus = 'pending' | 'approved' | 'rejected'
export type PositionScope = 'national' | 'county' | 'constituency' | 'ward'

export interface Party {
  id: string
  name: string
  symbol: string // ionicon-style key or emoji fallback, we render an Ionicon
  color: string
}

export interface Position {
  id: string
  name: string
  scope: PositionScope
}

export interface Candidate {
  id: string
  name: string
  positionId: string
  partyId: string
  photoSeed: string
  manifesto: string
  scope: { level: PositionScope; countyId?: string }
  status: CandidateStatus
  votes: number
  createdAt: number
}

export interface County { id: string; name: string }
export interface Constituency { id: string; name: string; countyId: string }
export interface Ward { id: string; name: string; constituencyId: string }
export interface PollingStation { id: string; name: string; wardId: string }

export interface Geography {
  counties: County[]
  constituencies: Constituency[]
  wards: Ward[]
  pollingStations: PollingStation[]
}

export interface Voter {
  id: string
  nationalId: string
  fullName: string
  email: string
  phone: string
  password: string
  dob: string
  gender: string
  countyId: string
  constituencyId: string
  wardId: string
  pollingStationId: string
  status: VoterStatus
  role: Role
  hasVoted: Record<string, boolean>
  createdAt: number
}

export interface Election {
  id: string
  name: string
  status: 'draft' | 'open' | 'closed' | 'certified'
  startAt: number
  endAt: number
  resultsPublished: boolean
  positions: string[] // position ids in play
}

export interface Block {
  index: number
  timestamp: number
  voterHash: string
  choicesHash: string
  previousHash: string
  hash: string
}

export interface VoteRecord {
  id: string
  voterHash: string
  electionId: string
  choices: { positionId: string; candidateId: string }[]
  blockIndex: number
  blockHash: string
  timestamp: number
  receiptCode: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'bot'
  text: string
  timestamp: number
}

export interface AuditLogEntry {
  id: string
  actor: string
  action: string
  target: string
  timestamp: number
}
