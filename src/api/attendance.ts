/**
 * Attendance & Event Service API Client
 * Mock implementation mirroring: GET/POST /events, POST /attendance, GET /attendance/summary
 */
import type { ChurchEvent, AttendanceRecord, AttendanceSummary, EventType, RecurrencePattern } from '@/types'
import { mockDelay, mockDelaySuccess } from './_mockDelay'
import { MOCK_EVENTS, MOCK_ATTENDANCE, addSessionEvent, addSessionAttendance, sessionEvents, sessionAttendance } from '@/data/events'

let eventStore: ChurchEvent[] = [...MOCK_EVENTS]
let attendanceStore: AttendanceRecord[] = [...MOCK_ATTENDANCE]

export async function listEvents(): Promise<ChurchEvent[]> {
  await mockDelay()
  const all = [...sessionEvents, ...eventStore]
  return all.sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
}

export async function getUpcomingEvents(limit = 5): Promise<ChurchEvent[]> {
  await mockDelay()
  const now = new Date()
  const all = [...sessionEvents, ...eventStore]
  return all
    .filter(e => new Date(e.startDate) >= now)
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
    .slice(0, limit)
}

export interface CreateEventPayload {
  title: string
  type: EventType
  description?: string
  location: string
  startDate: string
  endDate: string
  recurrence: RecurrencePattern
}

export async function createEvent(payload: CreateEventPayload): Promise<ChurchEvent> {
  await mockDelaySuccess()
  const newEvent: ChurchEvent = {
    id: `evt-${Date.now()}`,
    organizationId: 'org-gcc-001',
    ...payload,
    createdBy: 'user-001',
    createdAt: new Date().toISOString(),
  }
  addSessionEvent(newEvent)
  return newEvent
}

export interface BulkAttendancePayload {
  eventId: string
  date: string
  totalAdults: number
  totalChildren: number
  recordedBy?: string
}

export async function recordBulkAttendance(payload: BulkAttendancePayload): Promise<AttendanceRecord> {
  await mockDelaySuccess()
  const record: AttendanceRecord = {
    id: `att-${Date.now()}`,
    eventId: payload.eventId,
    organizationId: 'org-gcc-001',
    date: payload.date,
    totalAdults: payload.totalAdults,
    totalChildren: payload.totalChildren,
    totalCount: payload.totalAdults + payload.totalChildren,
    checkedInMembers: [],
    recordedBy: payload.recordedBy ?? 'user-001',
    createdAt: new Date().toISOString(),
  }
  addSessionAttendance(record)
  return record
}

export async function checkInMember(eventId: string, memberId: string, date: string): Promise<void> {
  await mockDelaySuccess()
  // Find existing record for this event/date or create one
  const allRecords = [...sessionAttendance, ...attendanceStore]
  const existing = allRecords.find(r => r.eventId === eventId && r.date.startsWith(date.slice(0, 10)))

  if (existing) {
    if (!existing.checkedInMembers.includes(memberId)) {
      existing.checkedInMembers.push(memberId)
      existing.totalCount = existing.totalAdults + existing.totalChildren + existing.checkedInMembers.length
    }
  } else {
    const newRecord: AttendanceRecord = {
      id: `att-ci-${Date.now()}`,
      eventId,
      organizationId: 'org-gcc-001',
      date,
      totalAdults: 1,
      totalChildren: 0,
      totalCount: 1,
      checkedInMembers: [memberId],
      recordedBy: 'user-001',
      createdAt: new Date().toISOString(),
    }
    addSessionAttendance(newRecord)
  }
}

export async function getAttendanceSummary(): Promise<AttendanceSummary> {
  await mockDelay()
  const allRecords = [...sessionAttendance, ...attendanceStore]
  const now = new Date()

  const todayRecords = allRecords.filter(r => {
    const d = new Date(r.date)
    return d.toDateString() === now.toDateString()
  })

  const weekStart = new Date(now)
  weekStart.setDate(now.getDate() - now.getDay())
  weekStart.setHours(0, 0, 0, 0)
  const weekRecords = allRecords.filter(r => new Date(r.date) >= weekStart)

  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
  const monthRecords = allRecords.filter(r => new Date(r.date) >= monthStart)

  const lastWeekStart = new Date(weekStart)
  lastWeekStart.setDate(weekStart.getDate() - 7)
  const lastWeekRecords = allRecords.filter(r => {
    const d = new Date(r.date)
    return d >= lastWeekStart && d < weekStart
  })

  const sum = (records: AttendanceRecord[]) => records.reduce((s, r) => s + r.totalCount, 0)
  const thisWeekTotal = sum(weekRecords)
  const lastWeekTotal = sum(lastWeekRecords)

  return {
    today: sum(todayRecords),
    thisWeek: thisWeekTotal,
    thisMonth: sum(monthRecords),
    lastWeekGrowth: lastWeekTotal === 0 ? 0 : Math.round(((thisWeekTotal - lastWeekTotal) / lastWeekTotal) * 100),
    lastMonthGrowth: 12, // mock positive growth
  }
}

export async function getAttendanceForEvent(eventId: string): Promise<AttendanceRecord[]> {
  await mockDelay()
  const all = [...sessionAttendance, ...attendanceStore]
  return all.filter(r => r.eventId === eventId)
}
