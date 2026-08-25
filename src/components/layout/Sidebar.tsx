import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Users, Calendar, DollarSign,
  BarChart2, Settings, LogOut, Layers, Megaphone,
  UserCog, ChevronRight, X, Building2
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/stores/authStore'
import { canViewFinance, canViewSettings } from '@/lib/rbac'
import { Avatar } from '@/components/ui/Avatar'
import { logout as apiLogout } from '@/api/iam'
import toast from 'react-hot-toast'
import type { RoleId } from '@/types'

interface NavItem {
  to: string
  icon: React.ReactNode
  label: string
  badge?: number
  requirePermission?: (role: RoleId | undefined) => boolean
}

interface NavSection {
  label: string
  items: NavItem[]
}

const NAV_SECTIONS: NavSection[] = [
  {
    label: 'Overview',
    items: [
      { to: '/dashboard', icon: <LayoutDashboard size={17} strokeWidth={1.8} />, label: 'Dashboard' },
    ],
  },
  {
    label: 'Ministry',
    items: [
      { to: '/members', icon: <Users size={17} strokeWidth={1.8} />, label: 'Members', badge: 4 },
      { to: '/departments', icon: <Layers size={17} strokeWidth={1.8} />, label: 'Departments' },
      { to: '/attendance', icon: <Calendar size={17} strokeWidth={1.8} />, label: 'Attendance' },
    ],
  },
  {
    label: 'Finance',
    items: [
      { to: '/finance', icon: <DollarSign size={17} strokeWidth={1.8} />, label: 'Finance', requirePermission: canViewFinance },
      { to: '/reports', icon: <BarChart2 size={17} strokeWidth={1.8} />, label: 'Reports' },
    ],
  },
  {
    label: 'Communication',
    items: [
      { to: '/announcements', icon: <Megaphone size={17} strokeWidth={1.8} />, label: 'Announcements' },
    ],
  },
  {
    label: 'Management',
    items: [
      { to: '/staff', icon: <UserCog size={17} strokeWidth={1.8} />, label: 'Staff' },
      { to: '/settings', icon: <Settings size={17} strokeWidth={1.8} />, label: 'Settings', requirePermission: canViewSettings },
    ],
  },
]

interface SidebarProps {
  mobile?: boolean
  onClose?: () => void
}

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const { user, role, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try { await apiLogout() } finally {
      logout()
      navigate('/login')
      toast.success('Signed out successfully')
    }
  }

  const handleNavClick = () => {
    onClose?.()
  }

  return (
    <div className="flex flex-col h-full" style={{ background: 'var(--sidebar-bg)' }}>
      {/* Brand header */}
      <div className="flex items-center justify-between px-5 py-5" style={{ borderBottom: '1px solid var(--sidebar-border)' }}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[var(--accent)] flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-900/50">
            <Building2 size={15} className="text-white" strokeWidth={2} />
          </div>
          <div>
            <p className="font-bold text-sm leading-none tracking-tight" style={{ color: 'var(--sidebar-text)' }}>
              Sanctuary360
            </p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--sidebar-text-3)' }}>
              Church Management
            </p>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
            style={{ color: 'var(--sidebar-text-2)' }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-5">
        {NAV_SECTIONS.map((section) => {
          const visibleItems = section.items.filter(item =>
            !item.requirePermission || item.requirePermission(role ?? undefined)
          )
          if (visibleItems.length === 0) return null

          return (
            <div key={section.label}>
              <p className="text-label px-3 mb-1.5" style={{ color: 'var(--sidebar-text-3)' }}>
                {section.label}
              </p>
              <div className="space-y-0.5">
                {visibleItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={handleNavClick}
                    className={({ isActive }) => cn(
                      'relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group',
                      isActive
                        ? 'sidebar-nav-active'
                        : 'hover:bg-[var(--sidebar-hover-bg)]'
                    )}
                    style={({ isActive }) => ({
                      color: isActive ? 'var(--sidebar-text)' : 'var(--sidebar-text-2)',
                    })}
                  >
                    {({ isActive }) => (
                      <>
                        <span className={cn(
                          'flex-shrink-0 transition-colors duration-200',
                          isActive ? 'text-[var(--accent)]' : 'group-hover:text-white/70'
                        )}>
                          {item.icon}
                        </span>
                        <span className="flex-1 truncate">{item.label}</span>
                        {(item.badge ?? 0) > 0 && (
                          <span className="w-5 h-5 rounded-full bg-[var(--danger)] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                            {(item.badge ?? 0) > 9 ? '9+' : item.badge}
                          </span>
                        )}
                        {isActive && (
                          <motion.span
                            layoutId="nav-indicator"
                            className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[var(--accent)] rounded-r-full"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          )
        })}
      </nav>

      {/* User footer */}
      <div className="px-3 pb-4 pt-3" style={{ borderTop: '1px solid var(--sidebar-border)' }}>
        <div
          className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-colors cursor-pointer group"
          style={{ background: 'var(--sidebar-hover-bg)' }}
        >
          <Avatar name={user?.name ?? 'User'} src={user?.avatarUrl} size={32} />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold truncate" style={{ color: 'var(--sidebar-text)' }}>
              {user?.name ?? 'Unknown'}
            </p>
            <p className="text-xs truncate capitalize" style={{ color: 'var(--sidebar-text-3)' }}>
              {(role ?? '').replace(/_/g, ' ')}
            </p>
          </div>
          <ChevronRight size={14} style={{ color: 'var(--sidebar-text-3)' }} />
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm mt-1 transition-all group"
          style={{ color: 'var(--sidebar-text-2)' }}
          onMouseEnter={e => { e.currentTarget.style.color = '#f87171'; e.currentTarget.style.background = 'rgba(217,64,64,0.08)' }}
          onMouseLeave={e => { e.currentTarget.style.color = 'var(--sidebar-text-2)'; e.currentTarget.style.background = '' }}
        >
          <LogOut size={16} />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  )
}

export function Sidebar() {
  return (
    <motion.aside
      initial={{ x: -12, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="w-60 h-full flex-shrink-0 hidden md:block"
    >
      <SidebarContent />
    </motion.aside>
  )
}

// Mobile sidebar drawer
interface MobileSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 backdrop z-40 md:hidden"
            onClick={onClose}
          />
          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
            className="fixed left-0 top-0 bottom-0 w-72 z-50 md:hidden shadow-2xl"
          >
            <SidebarContent onClose={onClose} />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
