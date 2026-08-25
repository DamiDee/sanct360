import type { RoleId } from '@/types'

// ── Permission keys ────────────────────────────────────────────────────────
export type PermissionKey =
  | 'view_dashboard'
  | 'view_members'
  | 'manage_members'
  | 'view_attendance'
  | 'manage_attendance'
  | 'manage_events'
  | 'view_finance'
  | 'manage_finance'
  | 'view_reports'
  | 'export_reports'
  | 'view_settings'
  | 'manage_settings'
  | 'manage_roles'
  | 'manage_departments'

// ── Default permission matrix ──────────────────────────────────────────────
const PERMISSIONS: Record<RoleId, Set<PermissionKey>> = {
  super_admin: new Set([
    'view_dashboard',
    'view_members', 'manage_members',
    'view_attendance', 'manage_attendance', 'manage_events',
    'view_finance', 'manage_finance',
    'view_reports', 'export_reports',
    'view_settings', 'manage_settings', 'manage_roles', 'manage_departments',
  ]),
  pastor_admin: new Set([
    'view_dashboard',
    'view_members', 'manage_members',
    'view_attendance', 'manage_attendance', 'manage_events',
    'view_finance',
    'view_reports', 'export_reports',
  ]),
  worker: new Set([
    'view_dashboard',
    'view_members',
    'view_attendance', 'manage_attendance', 'manage_events',
  ]),
}

// ── Main RBAC helper ───────────────────────────────────────────────────────
export function can(role: RoleId | undefined, permission: PermissionKey): boolean {
  if (!role) return false
  return PERMISSIONS[role]?.has(permission) ?? false
}

export function canAny(role: RoleId | undefined, permissions: PermissionKey[]): boolean {
  return permissions.some(p => can(role, p))
}

export function canAll(role: RoleId | undefined, permissions: PermissionKey[]): boolean {
  return permissions.every(p => can(role, p))
}

// ── Nav visibility helpers ─────────────────────────────────────────────────
export function canViewFinance(role: RoleId | undefined): boolean {
  return can(role, 'view_finance')
}

export function canViewSettings(role: RoleId | undefined): boolean {
  return can(role, 'view_settings')
}

export function canManageMembers(role: RoleId | undefined): boolean {
  return can(role, 'manage_members')
}

export function canExportReports(role: RoleId | undefined): boolean {
  return can(role, 'export_reports')
}

// ── Role metadata ──────────────────────────────────────────────────────────
export const ROLE_LABELS: Record<RoleId, string> = {
  super_admin: 'Super Administrator',
  pastor_admin: 'Resident Pastor / Admin',
  worker: 'Worker / Department Leader',
}

export const ROLE_DESCRIPTIONS: Record<RoleId, string> = {
  super_admin: 'Full platform access including settings, roles, and all data.',
  pastor_admin: 'Can view financial data and manage all ministry operations.',
  worker: 'Can view members and manage attendance records only.',
}

export const ALL_PERMISSIONS: Array<{ key: PermissionKey; label: string; group: string }> = [
  { key: 'view_dashboard', label: 'View Dashboard', group: 'Dashboard' },
  { key: 'view_members', label: 'View Members', group: 'Members' },
  { key: 'manage_members', label: 'Manage Members (Create/Edit)', group: 'Members' },
  { key: 'view_attendance', label: 'View Attendance', group: 'Attendance' },
  { key: 'manage_attendance', label: 'Record Attendance', group: 'Attendance' },
  { key: 'manage_events', label: 'Create & Edit Events', group: 'Attendance' },
  { key: 'view_finance', label: 'View Financial Data', group: 'Finance' },
  { key: 'manage_finance', label: 'Log Income & Expenses', group: 'Finance' },
  { key: 'view_reports', label: 'View Reports', group: 'Reports' },
  { key: 'export_reports', label: 'Export Reports (CSV)', group: 'Reports' },
  { key: 'view_settings', label: 'View Settings', group: 'Settings' },
  { key: 'manage_settings', label: 'Edit Branding & Config', group: 'Settings' },
  { key: 'manage_roles', label: 'Manage Roles & Permissions', group: 'Settings' },
  { key: 'manage_departments', label: 'Manage Departments', group: 'Settings' },
]

export function getDefaultPermissions(role: RoleId): Record<PermissionKey, boolean> {
  return Object.fromEntries(
    ALL_PERMISSIONS.map(p => [p.key, PERMISSIONS[role].has(p.key)])
  ) as Record<PermissionKey, boolean>
}
