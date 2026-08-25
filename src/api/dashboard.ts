/**
 * Dashboard & Reporting Service API Client (BFF layer)
 * Aggregates data from other services for dashboard widgets.
 * In production: this calls the Dashboard Aggregation Service (BFF), not individual microservices.
 */
import type { DashboardSummary, ActivityFeedItem, BirthdayEntry } from '@/types'
import { mockDelay } from './_mockDelay'
import { MOCK_MEMBERS, BIRTHDAY_MEMBERS, RECENT_SIGNUPS } from '@/data/members'
import { MOCK_EVENTS, MOCK_ATTENDANCE } from '@/data/events'
import { MOCK_ORGANIZATION, MOCK_DEPARTMENTS } from '@/data/org'
import { computeFinanceSummary, MOCK_TRANSACTIONS, sessionTransactions } from '@/data/finance'

// Activity feed items — simulating live join/service/delete requests
const MOCK_ACTIVITY: ActivityFeedItem[] = [
  {
    id: 'act-001', type: 'join_request',
    actorName: 'Chinonso Okafor',
    actorAvatarUrl: 'https://ui-avatars.com/api/?name=Chinonso+Okafor&size=40&background=8B5CF6&color=fff&bold=true',
    description: 'Chinonso Okafor has requested to join the church as a member.',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    isRead: false, urgency: 'normal',
  },
  {
    id: 'act-002', type: 'join_request',
    actorName: 'Adaeze Nwosu',
    actorAvatarUrl: 'https://ui-avatars.com/api/?name=Adaeze+Nwosu&size=40&background=0EA5E9&color=fff&bold=true',
    description: 'Adaeze Nwosu submitted a self-registration form.',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    isRead: false, urgency: 'normal',
  },
  {
    id: 'act-003', type: 'service_request',
    actorName: 'Biodun Oladipo',
    actorAvatarUrl: 'https://ui-avatars.com/api/?name=Biodun+Oladipo&size=40&background=F59E0B&color=fff&bold=true',
    description: 'Biodun Oladipo has requested to join the Choir department.',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    isRead: false, urgency: 'normal',
  },
  {
    id: 'act-004', type: 'join_request',
    actorName: 'Fatima Ibrahim',
    actorAvatarUrl: 'https://ui-avatars.com/api/?name=Fatima+Ibrahim&size=40&background=10B981&color=fff&bold=true',
    description: 'Fatima Ibrahim has requested to join as First Timer.',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    isRead: false, urgency: 'normal',
  },
  {
    id: 'act-005', type: 'service_request',
    actorName: 'Kemi Adebayo',
    actorAvatarUrl: 'https://ui-avatars.com/api/?name=Kemi+Adebayo&size=40&background=3B82F6&color=fff&bold=true',
    description: 'Kemi Adebayo has requested pastoral counselling appointment.',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    isRead: true, urgency: 'high',
  },
  {
    id: 'act-006', type: 'service_request',
    actorName: 'Samuel Afolabi',
    actorAvatarUrl: 'https://ui-avatars.com/api/?name=Samuel+Afolabi&size=40&background=EF4444&color=fff&bold=true',
    description: 'Samuel Afolabi submitted a welfare support request.',
    timestamp: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString(),
    isRead: true, urgency: 'high',
  },
  {
    id: 'act-007', type: 'service_request',
    actorName: 'Grace Okonkwo',
    actorAvatarUrl: 'https://ui-avatars.com/api/?name=Grace+Okonkwo&size=40&background=8B5CF6&color=fff&bold=true',
    description: 'Grace Okonkwo requested to advance to New Convert stage.',
    timestamp: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString(),
    isRead: true, urgency: 'normal',
  },
  {
    id: 'act-008', type: 'service_request',
    actorName: 'Nnamdi Okeke',
    actorAvatarUrl: 'https://ui-avatars.com/api/?name=Nnamdi+Okeke&size=40&background=0EA5E9&color=fff&bold=true',
    description: 'Nnamdi Okeke applied for Baptism class enrollment.',
    timestamp: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
    isRead: true, urgency: 'normal',
  },
  {
    id: 'act-009', type: 'service_request',
    actorName: 'Funmi Adeleke',
    actorAvatarUrl: 'https://ui-avatars.com/api/?name=Funmi+Adeleke&size=40&background=F59E0B&color=fff&bold=true',
    description: 'Funmi Adeleke requested to join the Media department.',
    timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    isRead: true, urgency: 'normal',
  },
  {
    id: 'act-010', type: 'delete_request',
    actorName: 'System Administrator',
    description: 'Duplicate member record detected: Babatunde Adewale (mem-003). Review and resolve.',
    timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
    isRead: false, urgency: 'high',
  },
]

export async function getDashboardSummary(): Promise<DashboardSummary> {
  await mockDelay()

  const allMembers = MOCK_MEMBERS
  const now = new Date()
  const allTransactions = [...sessionTransactions, ...MOCK_TRANSACTIONS]

  const financeSummary = computeFinanceSummary(allTransactions, 'month')
  const upcomingEvents = MOCK_EVENTS
    .filter(e => new Date(e.startDate) >= now)
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())

  // Attendance: last 7 days
  const weekAgo = new Date(now)
  weekAgo.setDate(now.getDate() - 7)
  const recentAttendance = MOCK_ATTENDANCE.filter(r => new Date(r.date) >= weekAgo)
  const weekTotal = recentAttendance.reduce((s, r) => s + r.totalCount, 0)

  const membersByStage = {
    visitor: allMembers.filter(m => m.journeyStage === 'visitor').length,
    first_timer: allMembers.filter(m => m.journeyStage === 'first_timer').length,
    new_convert: allMembers.filter(m => m.journeyStage === 'new_convert').length,
    member: allMembers.filter(m => m.journeyStage === 'member').length,
    worker: allMembers.filter(m => m.journeyStage === 'worker').length,
  }

  const adults = allMembers.filter(m => {
    if (!m.dateOfBirth) return true
    const age = (now.getTime() - new Date(m.dateOfBirth).getTime()) / (365.25 * 24 * 3600 * 1000)
    return age >= 18
  }).length
  const children = allMembers.length - adults

  return {
    org: {
      id: MOCK_ORGANIZATION.id,
      name: MOCK_ORGANIZATION.name,
      address: `${MOCK_ORGANIZATION.address}, ${MOCK_ORGANIZATION.city}`,
      branding: MOCK_ORGANIZATION.branding,
    },
    membershipStats: {
      total: allMembers.length,
      adults,
      children,
      visitors: membersByStage.visitor,
      firstTimers: membersByStage.first_timer,
      newConverts: membersByStage.new_convert,
      members: membersByStage.member,
      workers: membersByStage.worker,
      activeCount: allMembers.filter(m => m.isActive).length,
    },
    adminCount: 3,
    eventCount: MOCK_EVENTS.length,
    departmentCount: MOCK_DEPARTMENTS.length,
    upcomingEvent: upcomingEvents[0],
    recentSignups: RECENT_SIGNUPS.map(m => ({
      id: m.id, membershipId: m.membershipId,
      firstName: m.firstName, lastName: m.lastName,
      phone: m.phone, email: m.email,
      journeyStage: m.journeyStage, dateJoined: m.dateJoined,
      isActive: m.isActive, avatarUrl: m.avatarUrl, departmentId: m.departmentId,
    })),
    attendanceSummary: {
      today: 0,  // No service today
      thisWeek: weekTotal,
      thisMonth: MOCK_ATTENDANCE.reduce((s, r) => s + r.totalCount, 0),
      lastWeekGrowth: 8,
      lastMonthGrowth: 12,
    },
    financeSummary: {
      totalIncome: financeSummary.totalIncome,
      totalExpenses: financeSummary.totalExpenses,
      balance: financeSummary.balance,
    },
    pendingJoinRequests: 4,
    pendingServiceRequests: 9,
    pendingDeleteRequests: 1,
  }
}

export async function getActivityFeed(): Promise<ActivityFeedItem[]> {
  await mockDelay()
  return [...MOCK_ACTIVITY]
}

export async function getBirthdays(): Promise<BirthdayEntry[]> {
  await mockDelay()
  return BIRTHDAY_MEMBERS.map(m => ({
    memberId: m.id,
    name: `${m.firstName} ${m.lastName}`,
    dateOfBirth: m.dateOfBirth!,
    avatarUrl: m.avatarUrl,
    journeyStage: m.journeyStage,
  }))
}
