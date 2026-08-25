/**
 * Member Management Service API Client
 * Mock implementation — mirrors real API shapes.
 * Endpoints: GET /members, POST /members, GET /members/:id, PATCH /members/:id
 */
import type { Member, MemberListItem, MemberFilter } from '@/types'
import { mockDelay, mockDelaySuccess } from './_mockDelay'
import { MOCK_MEMBERS } from '@/data/members'
import { avatarUrl, generateMembershipId } from '@/lib/utils'

// In-memory store (persists during session)
let memberStore: Member[] = [...MOCK_MEMBERS]

export async function listMembers(filter: MemberFilter = {}): Promise<{ data: MemberListItem[]; total: number }> {
  await mockDelay()
  let result = [...memberStore]

  if (filter.search) {
    const q = filter.search.toLowerCase()
    result = result.filter(m =>
      `${m.firstName} ${m.lastName}`.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q) ||
      m.phone.includes(q) ||
      m.membershipId.toLowerCase().includes(q)
    )
  }

  if (filter.journeyStage && filter.journeyStage !== 'all') {
    result = result.filter(m => m.journeyStage === filter.journeyStage)
  }

  if (filter.departmentId) {
    result = result.filter(m => m.departmentId === filter.departmentId)
  }

  if (filter.isActive !== undefined) {
    result = result.filter(m => m.isActive === filter.isActive)
  }

  const total = result.length
  const page = filter.page ?? 1
  const pageSize = filter.pageSize ?? 50
  const paginated = result.slice((page - 1) * pageSize, page * pageSize)

  const items: MemberListItem[] = paginated.map(m => ({
    id: m.id,
    membershipId: m.membershipId,
    firstName: m.firstName,
    lastName: m.lastName,
    phone: m.phone,
    email: m.email,
    journeyStage: m.journeyStage,
    dateJoined: m.dateJoined,
    isActive: m.isActive,
    avatarUrl: m.avatarUrl,
    departmentId: m.departmentId,
  }))

  return { data: items, total }
}

export async function getMember(id: string): Promise<Member> {
  await mockDelay()
  const member = memberStore.find(m => m.id === id)
  if (!member) throw new Error(`Member ${id} not found`)
  return { ...member }
}

export interface CreateMemberPayload {
  firstName: string
  lastName: string
  gender: Member['gender']
  phone: string
  email: string
  address: string
  city: string
  state: string
  country?: string
  dateOfBirth?: string
  maritalStatus?: Member['maritalStatus']
  occupation?: string
  journeyStage?: Member['journeyStage']
}

export async function createMember(payload: CreateMemberPayload): Promise<Member> {
  await mockDelaySuccess()

  const id = `mem-${String(memberStore.length + 1).padStart(3, '0')}-${Date.now()}`
  const year = new Date().getFullYear()
  const membershipId = generateMembershipId('GCC', year, memberStore.length + 1)

  const newMember: Member = {
    id,
    membershipId,
    organizationId: 'org-gcc-001',
    firstName: payload.firstName,
    lastName: payload.lastName,
    gender: payload.gender,
    phone: payload.phone,
    email: payload.email,
    address: payload.address,
    city: payload.city,
    state: payload.state,
    country: payload.country ?? 'Nigeria',
    dateOfBirth: payload.dateOfBirth,
    maritalStatus: payload.maritalStatus,
    occupation: payload.occupation,
    journeyStage: payload.journeyStage ?? 'visitor',
    journeyHistory: [{ from: null, to: payload.journeyStage ?? 'visitor', date: new Date().toISOString() }],
    dateJoined: new Date().toISOString(),
    isActive: true,
    avatarUrl: avatarUrl(`${payload.firstName} ${payload.lastName}`),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  memberStore = [newMember, ...memberStore]
  return newMember
}

export async function updateMember(id: string, updates: Partial<Member>): Promise<Member> {
  await mockDelaySuccess()
  const idx = memberStore.findIndex(m => m.id === id)
  if (idx === -1) throw new Error(`Member ${id} not found`)

  memberStore[idx] = {
    ...memberStore[idx],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  return { ...memberStore[idx] }
}

export async function advanceMemberJourney(
  id: string,
  toStage: Member['journeyStage'],
  notes?: string
): Promise<Member> {
  await mockDelaySuccess()
  const idx = memberStore.findIndex(m => m.id === id)
  if (idx === -1) throw new Error(`Member ${id} not found`)

  const current = memberStore[idx]
  const transition = {
    from: current.journeyStage,
    to: toStage,
    date: new Date().toISOString(),
    notes,
  }

  memberStore[idx] = {
    ...current,
    journeyStage: toStage,
    journeyHistory: [...current.journeyHistory, transition],
    updatedAt: new Date().toISOString(),
  }
  return { ...memberStore[idx] }
}

export interface DuplicateCheckResult {
  hasDuplicate: boolean
  matches: Array<{ id: string; name: string; email: string; phone: string; membershipId: string }>
}

export async function checkDuplicate(email?: string, phone?: string): Promise<DuplicateCheckResult> {
  await mockDelay()
  const matches = memberStore.filter(m =>
    (email && m.email.toLowerCase() === email.toLowerCase()) ||
    (phone && m.phone.replace(/\s/g, '') === phone.replace(/\s/g, ''))
  )

  return {
    hasDuplicate: matches.length > 0,
    matches: matches.map(m => ({
      id: m.id,
      name: `${m.firstName} ${m.lastName}`,
      email: m.email,
      phone: m.phone,
      membershipId: m.membershipId,
    })),
  }
}

export function getMemberStore(): Member[] {
  return memberStore
}
