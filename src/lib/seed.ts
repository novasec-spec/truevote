import type {
  Candidate, County, Constituency, Ward, PollingStation, Party, Position, Voter, Election,
} from '../types'
import { genId } from './crypto'

// Small mock geography — 3 counties, 2 constituencies each, 2 wards each, 2 stations each.
export function seedGeography() {
  const counties: County[] = [
    { id: 'c1', name: 'Nairobi' },
    { id: 'c2', name: 'Mombasa' },
    { id: 'c3', name: 'Kisumu' },
  ]
  const constituencies: Constituency[] = [
    { id: 'k1', name: 'Westlands', countyId: 'c1' },
    { id: 'k2', name: 'Embakasi', countyId: 'c1' },
    { id: 'k3', name: 'Nyali', countyId: 'c2' },
    { id: 'k4', name: 'Likoni', countyId: 'c2' },
    { id: 'k5', name: 'Kisumu Central', countyId: 'c3' },
    { id: 'k6', name: 'Nyando', countyId: 'c3' },
  ]
  const wards: Ward[] = constituencies.flatMap((k) => [
    { id: `${k.id}w1`, name: `${k.name} North`, constituencyId: k.id },
    { id: `${k.id}w2`, name: `${k.name} South`, constituencyId: k.id },
  ])
  const pollingStations: PollingStation[] = wards.flatMap((w) => [
    { id: `${w.id}p1`, name: `${w.name} Primary School`, wardId: w.id },
    { id: `${w.id}p2`, name: `${w.name} Community Hall`, wardId: w.id },
  ])
  return { counties, constituencies, wards, pollingStations }
}

export const seedParties: Party[] = [
  { id: 'p1', name: 'Unity Alliance', symbol: 'shield', color: '#1E5EFF' },
  { id: 'p2', name: 'Progress Front', symbol: 'leaf', color: '#10B981' },
  { id: 'p3', name: 'Peoples Voice', symbol: 'megaphone', color: '#F59E0B' },
  { id: 'p4', name: 'National Renewal', symbol: 'star', color: '#EF4444' },
]

export const seedPositions: Position[] = [
  { id: 'pos_president', name: 'President', scope: 'national' },
  { id: 'pos_governor', name: 'Governor', scope: 'county' },
  { id: 'pos_senator', name: 'Senator', scope: 'county' },
  { id: 'pos_womenrep', name: 'Women Representative', scope: 'county' },
  { id: 'pos_mp', name: 'Member of Parliament', scope: 'constituency' },
  { id: 'pos_mca', name: 'Member of County Assembly', scope: 'ward' },
]

export function seedCandidates(): Candidate[] {
  const names = [
    ['Amani Otieno', 'p1'], ['Grace Wanjiru', 'p2'], ['David Mwangi', 'p3'], ['Fatuma Ali', 'p4'],
  ] as const
  const president: Candidate[] = names.map(([name, partyId]) => ({
    id: genId('cand'),
    name,
    positionId: 'pos_president',
    partyId,
    photoSeed: name,
    manifesto: `${name} pledges transparent leadership, economic renewal, and investment in healthcare and education for every citizen.`,
    scope: { level: 'national' },
    status: 'approved',
    votes: 0,
    createdAt: Date.now(),
  }))
  const governorsC1: Candidate[] = [
    { id: genId('cand'), name: 'Peter Kamau', positionId: 'pos_governor', partyId: 'p1', photoSeed: 'Peter Kamau', manifesto: 'Focused on infrastructure and youth employment across Nairobi.', scope: { level: 'county', countyId: 'c1' }, status: 'approved', votes: 0, createdAt: Date.now() },
    { id: genId('cand'), name: 'Susan Achieng', positionId: 'pos_governor', partyId: 'p2', photoSeed: 'Susan Achieng', manifesto: 'Healthcare access and clean water for every ward in Nairobi.', scope: { level: 'county', countyId: 'c1' }, status: 'approved', votes: 0, createdAt: Date.now() },
  ]
  return [...president, ...governorsC1]
}

export function seedVoters(geo: ReturnType<typeof seedGeography>): Voter[] {
  const base = (n: number, name: string, nationalId: string, email: string): Voter => ({
    id: genId('voter'),
    nationalId,
    fullName: name,
    email,
    phone: `+2547${(10000000 + n).toString().slice(0, 8)}`,
    password: 'Passw0rd!',
    dob: '1990-01-01',
    gender: n % 2 === 0 ? 'Female' : 'Male',
    countyId: geo.counties[n % geo.counties.length].id,
    constituencyId: geo.constituencies[n % geo.constituencies.length].id,
    wardId: geo.wards[n % geo.wards.length].id,
    pollingStationId: geo.pollingStations[n % geo.pollingStations.length].id,
    status: 'approved',
    role: 'voter',
    hasVoted: {},
    createdAt: Date.now(),
  })
  return [
    base(1, 'John Kariuki', '30011223', 'john.demo@truevote.test'),
    base(2, 'Mary Njeri', '30011224', 'mary.demo@truevote.test'),
    base(3, 'Brian Odhiambo', '30011225', 'brian.demo@truevote.test'),
  ]
}

export const seedAdmin: Voter = {
  id: genId('voter'),
  nationalId: 'ADMIN001',
  fullName: 'Election Administrator',
  email: 'admin@truevote.test',
  phone: '+254700000000',
  password: 'Admin123!',
  dob: '1985-01-01',
  gender: 'Other',
  countyId: 'c1',
  constituencyId: 'k1',
  wardId: 'k1w1',
  pollingStationId: 'k1w1p1',
  status: 'approved',
  role: 'admin',
  hasVoted: {},
  createdAt: Date.now(),
}

export function seedElection(): Election {
  const now = Date.now()
  return {
    id: 'TV-2027-GENERAL',
    name: 'TRUEVOTE 2027 General Election',
    status: 'open',
    startAt: now - 1000 * 60 * 60,
    endAt: now + 1000 * 60 * 60 * 24 * 3,
    resultsPublished: false,
    positions: seedPositions.map((p) => p.id),
  }
}
