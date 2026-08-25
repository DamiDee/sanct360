import type { ChurchEvent, AttendanceRecord } from '@/types'

export const MOCK_EVENTS: ChurchEvent[] = [
  {
    id: 'evt-001',
    organizationId: 'org-gcc-001',
    title: 'Sunday Morning Service',
    type: 'sunday_service',
    description: 'Join us for our weekly Sunday morning worship service.',
    location: '12 Bode Thomas Street, Surulere',
    startDate: '2025-08-24T08:00:00Z',
    endDate: '2025-08-24T11:00:00Z',
    recurrence: 'weekly',
    createdBy: 'mem-045',
    createdAt: '2025-01-01T00:00:00Z',
  },
  {
    id: 'evt-002',
    organizationId: 'org-gcc-001',
    title: 'Midweek Prayer & Bible Study',
    type: 'midweek_service',
    description: 'Mid-week service with prayer and in-depth Bible study.',
    location: '12 Bode Thomas Street, Surulere',
    startDate: '2025-08-27T18:00:00Z',
    endDate: '2025-08-27T20:00:00Z',
    recurrence: 'weekly',
    createdBy: 'mem-039',
    createdAt: '2025-01-01T00:00:00Z',
  },
  {
    id: 'evt-003',
    organizationId: 'org-gcc-001',
    title: 'Youth Service & Mentorship',
    type: 'youth_service',
    description: 'Monthly youth-focused service with mentorship breakouts.',
    location: '12 Bode Thomas Street, Surulere',
    startDate: '2025-08-29T16:00:00Z',
    endDate: '2025-08-29T19:00:00Z',
    recurrence: 'monthly',
    createdBy: 'mem-039',
    createdAt: '2025-01-01T00:00:00Z',
  },
  {
    id: 'evt-004',
    organizationId: 'org-gcc-001',
    title: 'Choir Rehearsal',
    type: 'choir_rehearsal',
    description: 'Weekly choir practice session.',
    location: '12 Bode Thomas Street, Surulere',
    startDate: '2025-08-23T10:00:00Z',
    endDate: '2025-08-23T13:00:00Z',
    recurrence: 'weekly',
    createdBy: 'mem-040',
    createdAt: '2025-01-01T00:00:00Z',
  },
  {
    id: 'evt-005',
    organizationId: 'org-gcc-001',
    title: 'Annual Harvest Thanksgiving Conference',
    type: 'conference',
    description: 'Three-day annual conference for thanksgiving and spiritual renewal.',
    location: 'Eko Hotel & Suites, Victoria Island',
    startDate: '2025-09-12T09:00:00Z',
    endDate: '2025-09-14T17:00:00Z',
    recurrence: 'none',
    createdBy: 'mem-045',
    createdAt: '2025-07-01T00:00:00Z',
  },
  {
    id: 'evt-006',
    organizationId: 'org-gcc-001',
    title: 'Workers Meeting',
    type: 'workers_meeting',
    description: 'Monthly meeting for all workers and department leaders.',
    location: '12 Bode Thomas Street, Surulere',
    startDate: '2025-08-30T09:00:00Z',
    endDate: '2025-08-30T12:00:00Z',
    recurrence: 'monthly',
    createdBy: 'mem-045',
    createdAt: '2025-01-01T00:00:00Z',
  },
  {
    id: 'evt-007',
    organizationId: 'org-gcc-001',
    title: 'Sunday Morning Service',
    type: 'sunday_service',
    description: 'Join us for our weekly Sunday morning worship service.',
    location: '12 Bode Thomas Street, Surulere',
    startDate: '2025-08-17T08:00:00Z',
    endDate: '2025-08-17T11:00:00Z',
    recurrence: 'weekly',
    createdBy: 'mem-045',
    createdAt: '2025-01-01T00:00:00Z',
  },
  {
    id: 'evt-008',
    organizationId: 'org-gcc-001',
    title: 'Sunday Morning Service',
    type: 'sunday_service',
    description: 'Join us for our weekly Sunday morning worship service.',
    location: '12 Bode Thomas Street, Surulere',
    startDate: '2025-08-10T08:00:00Z',
    endDate: '2025-08-10T11:00:00Z',
    recurrence: 'weekly',
    createdBy: 'mem-045',
    createdAt: '2025-01-01T00:00:00Z',
  },
]

// In-memory store for new events created during the session
export let sessionEvents: ChurchEvent[] = []

export function addSessionEvent(event: ChurchEvent): void {
  sessionEvents = [event, ...sessionEvents]
}

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  // Aug 17 Sunday Service
  {
    id: 'att-001', eventId: 'evt-007', organizationId: 'org-gcc-001',
    date: '2025-08-17T08:00:00Z', totalAdults: 287, totalChildren: 64,
    totalCount: 351, checkedInMembers: ['mem-027', 'mem-028', 'mem-029', 'mem-030', 'mem-031', 'mem-039', 'mem-040', 'mem-041', 'mem-042', 'mem-043', 'mem-044', 'mem-045'],
    recordedBy: 'mem-039', createdAt: '2025-08-17T11:30:00Z',
  },
  // Aug 10 Sunday Service
  {
    id: 'att-002', eventId: 'evt-008', organizationId: 'org-gcc-001',
    date: '2025-08-10T08:00:00Z', totalAdults: 312, totalChildren: 71,
    totalCount: 383, checkedInMembers: ['mem-027', 'mem-028', 'mem-031', 'mem-039', 'mem-040', 'mem-041', 'mem-042', 'mem-043', 'mem-044', 'mem-045'],
    recordedBy: 'mem-039', createdAt: '2025-08-10T11:30:00Z',
  },
  // Aug 13 Midweek
  {
    id: 'att-003', eventId: 'evt-002', organizationId: 'org-gcc-001',
    date: '2025-08-13T18:00:00Z', totalAdults: 134, totalChildren: 22,
    totalCount: 156, checkedInMembers: ['mem-027', 'mem-031', 'mem-039', 'mem-040', 'mem-045'],
    recordedBy: 'mem-039', createdAt: '2025-08-13T20:30:00Z',
  },
  // Aug 20 Midweek
  {
    id: 'att-004', eventId: 'evt-002', organizationId: 'org-gcc-001',
    date: '2025-08-20T18:00:00Z', totalAdults: 142, totalChildren: 28,
    totalCount: 170, checkedInMembers: ['mem-027', 'mem-028', 'mem-031', 'mem-039', 'mem-040', 'mem-044', 'mem-045'],
    recordedBy: 'mem-039', createdAt: '2025-08-20T20:30:00Z',
  },
  // Aug 16 Choir
  {
    id: 'att-005', eventId: 'evt-004', organizationId: 'org-gcc-001',
    date: '2025-08-16T10:00:00Z', totalAdults: 28, totalChildren: 0,
    totalCount: 28, checkedInMembers: ['mem-027', 'mem-034', 'mem-037', 'mem-040', 'mem-045'],
    recordedBy: 'mem-040', createdAt: '2025-08-16T13:30:00Z',
  },
]

// In-memory store for new attendance records
export let sessionAttendance: AttendanceRecord[] = []

export function addSessionAttendance(record: AttendanceRecord): void {
  sessionAttendance = [record, ...sessionAttendance]
}
