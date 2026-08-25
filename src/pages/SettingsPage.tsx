import { useState } from 'react'
import { PageWrapper } from '@/components/layout/AppShell'
import { useOrgStore } from '@/stores/orgStore'
import { useAuthStore } from '@/stores/authStore'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { PageHeader } from '@/components/ui/PageHeader'
import { Building2, Shield, Layers, Plus, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { DEFAULT_ROLES } from '@/data/org'
import { motion } from 'framer-motion'

export function SettingsPage() {
  const { org, setBranding, addDepartment, removeDepartment } = useOrgStore()
  const { user, role } = useAuthStore()

  const [orgName, setOrgName] = useState(org?.name ?? 'Grace Community Church')
  const [primaryColor, setPrimaryColor] = useState(org?.branding.primaryColor ?? '#1A3FAF')
  const [newDept, setNewDept] = useState('')

  const handleSaveOrg = (e: React.FormEvent) => {
    e.preventDefault()
    setBranding({ primaryColor })
    toast.success('Organization settings saved successfully')
  }

  const handleAddDepartment = () => {
    if (!newDept.trim() || !org) return
    const id = `dept-${Date.now()}`
    addDepartment({
      id,
      name: newDept.trim(),
      isCustom: true,
      createdAt: new Date().toISOString(),
    })
    setNewDept('')
    toast.success(`Department "${newDept.trim()}" added`)
  }

  return (
    <PageWrapper narrow>
      <div className="space-y-6">
        <PageHeader
          title="Settings & Administration"
          subtitle="Manage organization branding, departments, roles, and platform parameters"
        />

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-[var(--border)] p-6 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-[var(--primary-muted)] text-[var(--primary)] flex items-center justify-center">
              <Shield size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">Active Session Account</h2>
              <p className="text-xs text-slate-400">Current authenticated user details</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm bg-[var(--surface-2)] p-4 rounded-xl">
            <div>
              <p className="text-xs text-slate-400 font-medium">Signed in as</p>
              <p className="font-bold text-slate-900 mt-0.5">{user?.name}</p>
              <p className="text-xs text-slate-500">{user?.email}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Active System Role</p>
              <Badge variant="navy" className="mt-1 capitalize">
                {(role ?? '').replace(/_/g, ' ')}
              </Badge>
            </div>
          </div>
        </motion.div>

        {/* Org & Branding Form */}
        <motion.form
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          onSubmit={handleSaveOrg}
          className="bg-white rounded-2xl border border-[var(--border)] p-6 shadow-sm space-y-4"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] flex items-center justify-center">
              <Building2 size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">Organization & Theme Branding</h2>
              <p className="text-xs text-slate-400">Configure your church identity</p>
            </div>
          </div>

          <Input
            label="Organization Name"
            value={orgName}
            onChange={e => setOrgName(e.target.value)}
          />

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5 tracking-tight">Primary Theme Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={primaryColor}
                onChange={e => setPrimaryColor(e.target.value)}
                className="w-11 h-11 rounded-xl cursor-pointer border border-[var(--border)] p-1 bg-white"
              />
              <Input
                value={primaryColor}
                onChange={e => setPrimaryColor(e.target.value)}
                className="w-36 font-mono text-xs"
              />
            </div>
          </div>

          <Button type="submit" className="mt-2">
            Save Settings
          </Button>
        </motion.form>

        {/* Departments Registry */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl border border-[var(--border)] p-6 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Layers size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">Departments Registry</h2>
              <p className="text-xs text-slate-400">Manage operational church teams</p>
            </div>
          </div>

          <div className="flex gap-2 mb-4">
            <Input
              value={newDept}
              onChange={e => setNewDept(e.target.value)}
              placeholder="New department name…"
              className="flex-1"
            />
            <Button onClick={handleAddDepartment} disabled={!newDept.trim()} icon={<Plus size={15} />}>
              Add
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            {org?.departments.map(dept => (
              <span
                key={dept.id}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--surface-2)] border border-[var(--border-subtle)] rounded-xl text-sm font-semibold text-slate-700"
              >
                {dept.name}
                <button
                  type="button"
                  onClick={() => removeDepartment(dept.id)}
                  className="text-slate-400 hover:text-[var(--danger)] transition-colors"
                  aria-label={`Remove ${dept.name}`}
                >
                  <Trash2 size={13} />
                </button>
              </span>
            ))}
          </div>
        </motion.div>

        {/* Roles list */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-2xl border border-[var(--border)] p-6 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Shield size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">System Roles Summary</h2>
              <p className="text-xs text-slate-400">Configured RBAC access levels</p>
            </div>
          </div>

          <div className="space-y-3">
            {DEFAULT_ROLES.map(r => (
              <div key={r.id} className="p-4 bg-[var(--surface-2)] rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-900 tracking-tight">{r.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{r.description}</p>
                </div>
                <Badge variant={r.isSystem ? 'navy' : 'brand'} size="sm">
                  {r.permissions.filter(p => p.enabled).length} permissions
                </Badge>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  )
}
