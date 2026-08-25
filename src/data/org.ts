import type { Organization, Department, Role } from '@/types'

export const MOCK_DEPARTMENTS: Department[] = [
  { id: 'dept-1', name: 'Choir', isCustom: false, createdAt: '2024-01-01T00:00:00Z' },
  { id: 'dept-2', name: 'Ushering', isCustom: false, createdAt: '2024-01-01T00:00:00Z' },
  { id: 'dept-3', name: 'Media', isCustom: false, createdAt: '2024-01-01T00:00:00Z' },
  { id: 'dept-4', name: "Children's Church", isCustom: false, createdAt: '2024-01-01T00:00:00Z' },
  { id: 'dept-5', name: 'Welfare', isCustom: false, createdAt: '2024-01-01T00:00:00Z' },
]

export const MOCK_ORGANIZATION: Organization = {
  id: 'org-gcc-001',
  name: 'Grace Community Church',
  address: '12 Bode Thomas Street',
  city: 'Surulere',
  state: 'Lagos',
  country: 'Nigeria',
  email: 'admin@gracecommunitychurch.org',
  phone: '+234 801 234 5678',
  branding: {
    primaryColor: '#3B82F6',
    fontFamily: 'Inter',
    logoUrl: undefined,
  },
  departments: MOCK_DEPARTMENTS,
  createdAt: '2024-01-01T00:00:00Z',
}

export const DEFAULT_ROLES: Role[] = [
  {
    id: 'super_admin',
    name: 'Super Administrator',
    description: 'Full platform access including settings, roles, and all financial data.',
    isSystem: true,
    permissions: [
      { key: 'view_dashboard', label: 'View Dashboard', enabled: true },
      { key: 'view_members', label: 'View Members', enabled: true },
      { key: 'manage_members', label: 'Manage Members (Create/Edit)', enabled: true },
      { key: 'view_attendance', label: 'View Attendance', enabled: true },
      { key: 'manage_attendance', label: 'Record Attendance', enabled: true },
      { key: 'manage_events', label: 'Create & Edit Events', enabled: true },
      { key: 'view_finance', label: 'View Financial Data', enabled: true },
      { key: 'manage_finance', label: 'Log Income & Expenses', enabled: true },
      { key: 'view_reports', label: 'View Reports', enabled: true },
      { key: 'export_reports', label: 'Export Reports (CSV)', enabled: true },
      { key: 'view_settings', label: 'View Settings', enabled: true },
      { key: 'manage_settings', label: 'Edit Branding & Config', enabled: true },
      { key: 'manage_roles', label: 'Manage Roles & Permissions', enabled: true },
      { key: 'manage_departments', label: 'Manage Departments', enabled: true },
    ],
  },
  {
    id: 'pastor_admin',
    name: 'Resident Pastor / Admin',
    description: 'Can view financial data and manage all ministry operations.',
    isSystem: false,
    permissions: [
      { key: 'view_dashboard', label: 'View Dashboard', enabled: true },
      { key: 'view_members', label: 'View Members', enabled: true },
      { key: 'manage_members', label: 'Manage Members (Create/Edit)', enabled: true },
      { key: 'view_attendance', label: 'View Attendance', enabled: true },
      { key: 'manage_attendance', label: 'Record Attendance', enabled: true },
      { key: 'manage_events', label: 'Create & Edit Events', enabled: true },
      { key: 'view_finance', label: 'View Financial Data', enabled: true },
      { key: 'manage_finance', label: 'Log Income & Expenses', enabled: false },
      { key: 'view_reports', label: 'View Reports', enabled: true },
      { key: 'export_reports', label: 'Export Reports (CSV)', enabled: true },
      { key: 'view_settings', label: 'View Settings', enabled: false },
      { key: 'manage_settings', label: 'Edit Branding & Config', enabled: false },
      { key: 'manage_roles', label: 'Manage Roles & Permissions', enabled: false },
      { key: 'manage_departments', label: 'Manage Departments', enabled: false },
    ],
  },
  {
    id: 'worker',
    name: 'Worker / Department Leader',
    description: 'Can view members and manage attendance records only.',
    isSystem: false,
    permissions: [
      { key: 'view_dashboard', label: 'View Dashboard', enabled: true },
      { key: 'view_members', label: 'View Members', enabled: true },
      { key: 'manage_members', label: 'Manage Members (Create/Edit)', enabled: false },
      { key: 'view_attendance', label: 'View Attendance', enabled: true },
      { key: 'manage_attendance', label: 'Record Attendance', enabled: true },
      { key: 'manage_events', label: 'Create & Edit Events', enabled: true },
      { key: 'view_finance', label: 'View Financial Data', enabled: false },
      { key: 'manage_finance', label: 'Log Income & Expenses', enabled: false },
      { key: 'view_reports', label: 'View Reports', enabled: false },
      { key: 'export_reports', label: 'Export Reports (CSV)', enabled: false },
      { key: 'view_settings', label: 'View Settings', enabled: false },
      { key: 'manage_settings', label: 'Edit Branding & Config', enabled: false },
      { key: 'manage_roles', label: 'Manage Roles & Permissions', enabled: false },
      { key: 'manage_departments', label: 'Manage Departments', enabled: false },
    ],
  },
]

export const PRESET_DEPARTMENTS = [
  'Choir', 'Ushering', 'Media', "Children's Church", 'Welfare',
  'Evangelism', 'Prayer', 'Protocol', 'Security', 'Youth Ministry',
]
