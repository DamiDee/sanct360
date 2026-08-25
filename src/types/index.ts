// ─────────────────────────────────────────────
// Sanctuary360 — Shared TypeScript Interfaces
// One source of truth for all service shapes.
// ─────────────────────────────────────────────

// ── Organisation & Tenant ──────────────────────

export type FontFamily =
  | 'Inter'
  | 'Roboto'
  | 'Lato'
  | 'Merriweather'
  | 'Playfair Display'

export interface BrandingProfile {
  logoUrl?: string
  primaryColor: string  // hex e.g. "#3B82F6"
  fontFamily: FontFamily
}

export interface Department {
  id: string
  name: string
  isCustom: boolean
  createdAt: string
}

export interface Organization {
  id: string
  name: string
  address: string
  city: string
  state: string
  country: string
  email: string
  phone?: string
  branding: BrandingProfile
  departments: Department[]
  createdAt: string
}

// ── Auth & RBAC ───────────────────────────────

export type RoleId = 'super_admin' | 'pastor_admin' | 'worker'

export interface Permission {
  key: string
  label: string
  enabled: boolean
}

export interface Role {
  id: RoleId
  name: string
  description: string
  permissions: Permission[]
  isSystem: boolean  // true = cannot delete (Super Admin)
}

export interface User {
  id: string
  name: string
  email: string
  role: RoleId
  organizationId: string
  avatarUrl?: string
  createdAt: string
}

// ── Member Journey ───────────────────────────

export type JourneyStage =
  | 'visitor'
  | 'first_timer'
  | 'new_convert'
  | 'member'
  | 'worker'

export interface JourneyTransition {
  from: JourneyStage | null
  to: JourneyStage
  date: string
  notes?: string
  recordedBy?: string
}

export interface MemberStatusHistory {
  stage: JourneyStage
  changedAt: string
  notes?: string
}

// ── Member Profile ───────────────────────────

export interface EmergencyContact {
  name: string
  relationship: string
  phone: string
}

export interface Member {
  id: string
  membershipId: string     // auto-generated e.g. GCC-2024-0042
  organizationId: string

  // Personal
  firstName: string
  lastName: string
  preferredName?: string
  gender: 'male' | 'female' | 'other'
  dateOfBirth?: string
  maritalStatus?: 'single' | 'married' | 'divorced' | 'widowed'
  occupation?: string
  avatarUrl?: string

  // Contact
  phone: string
  email: string
  address: string
  city: string
  state: string
  country: string

  // Church
  journeyStage: JourneyStage
  journeyHistory: JourneyTransition[]
  departmentId?: string
  dateJoined: string
  isActive: boolean

  // Spiritual
  salvationDate?: string
  baptismStatus?: 'not_baptized' | 'baptized' | 'pending'
  foundationClassCompleted?: boolean
  bibleSchoolStatus?: 'not_enrolled' | 'enrolled' | 'completed'

  // Emergency
  emergencyContact?: EmergencyContact

  // Meta
  createdAt: string
  updatedAt: string
}

export interface MemberListItem extends Pick<Member,
  'id' | 'membershipId' | 'firstName' | 'lastName' | 'phone' | 'email' |
  'journeyStage' | 'dateJoined' | 'isActive' | 'avatarUrl' | 'departmentId'
> {}

// ── Events ────────────────────────────────────

export type EventType =
  | 'sunday_service'
  | 'midweek_service'
  | 'prayer_meeting'
  | 'workers_meeting'
  | 'youth_service'
  | 'choir_rehearsal'
  | 'conference'
  | 'outreach'
  | 'other'

export type RecurrencePattern = 'none' | 'weekly' | 'biweekly' | 'monthly'

export interface ChurchEvent {
  id: string
  organizationId: string
  title: string
  type: EventType
  description?: string
  location: string
  startDate: string   // ISO datetime
  endDate: string
  recurrence: RecurrencePattern
  createdBy: string
  createdAt: string
}

// ── Attendance ────────────────────────────────

export interface AttendanceRecord {
  id: string
  eventId: string
  organizationId: string
  date: string
  totalAdults: number
  totalChildren: number
  totalCount: number
  checkedInMembers: string[]  // member IDs
  recordedBy: string
  createdAt: string
}

export interface AttendanceSummary {
  today: number
  thisWeek: number
  thisMonth: number
  lastWeekGrowth: number    // percentage
  lastMonthGrowth: number
}

// ── Finance ───────────────────────────────────

export type IncomeCategory = 'tithes' | 'offerings' | 'building_fund'
export type ExpenseCategory = 'salaries' | 'utilities' | 'welfare'
export type TransactionType = 'income' | 'expense'

export interface Transaction {
  id: string
  organizationId: string
  type: TransactionType
  category: IncomeCategory | ExpenseCategory
  amount: number   // in kobo/cents, render as ₦
  description?: string
  date: string
  recordedBy: string
  createdAt: string
}

export interface Budget {
  organizationId: string
  period: string  // e.g. "2024-08"
  targetAmount: number
  incomeBudget: number
  expenseBudget: number
}

export interface FinanceSummary {
  totalIncome: number
  totalExpenses: number
  balance: number
  budget: Budget
  incomeByCategory: Record<IncomeCategory, number>
  expensesByCategory: Record<ExpenseCategory, number>
  weeklyTrend: Array<{ week: string; income: number; expenses: number }>
}

// ── Dashboard ─────────────────────────────────

export interface MembershipStats {
  total: number
  adults: number
  children: number
  visitors: number
  firstTimers: number
  newConverts: number
  members: number
  workers: number
  activeCount: number
}

export interface ActivityFeedItem {
  id: string
  type: 'join_request' | 'service_request' | 'delete_request' | 'registration'
  actorName: string
  actorAvatarUrl?: string
  description: string
  timestamp: string
  isRead: boolean
  urgency?: 'normal' | 'high'
}

export interface BirthdayEntry {
  memberId: string
  name: string
  dateOfBirth: string
  avatarUrl?: string
  journeyStage: JourneyStage
}

export interface DashboardSummary {
  org: Pick<Organization, 'id' | 'name' | 'address' | 'branding'>
  membershipStats: MembershipStats
  adminCount: number
  eventCount: number
  departmentCount: number
  upcomingEvent?: ChurchEvent
  recentSignups: MemberListItem[]
  attendanceSummary: AttendanceSummary
  financeSummary: Pick<FinanceSummary, 'totalIncome' | 'totalExpenses' | 'balance'>
  pendingJoinRequests: number
  pendingServiceRequests: number
  pendingDeleteRequests: number
}

// ── Onboarding ────────────────────────────────

export type OnboardingStepId =
  | 'org_details'
  | 'roles_permissions'
  | 'departments'
  | 'admin_account'

export interface OnboardingStepData {
  data: Record<string, unknown>
  isComplete: boolean
  savedAt: string
}

export interface OnboardingDraft {
  email: string
  currentStep: OnboardingStepId | 'complete'
  forms: Partial<Record<OnboardingStepId, OnboardingStepData>>
  startedAt: string
  updatedAt: string
}

// ── API Shapes ────────────────────────────────

export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
}

export interface MemberFilter {
  search?: string
  journeyStage?: JourneyStage | 'all'
  departmentId?: string
  isActive?: boolean
  page?: number
  pageSize?: number
}

// ── Validation / Zod-ready shapes ─────────────

export interface FinalOnboardingPayload {
  organization: {
    name: string
    address: string
    city: string
    state: string
    country: string
    email: string
    branding: BrandingProfile
  }
  roles: Array<{
    id: RoleId
    permissions: Record<string, boolean>
  }>
  departments: string[]  // department names
  admin: {
    firstName: string
    lastName: string
    email: string
    password: string
    address: string
    city: string
    state: string
  }
}
