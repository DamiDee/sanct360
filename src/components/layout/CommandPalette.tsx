import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, LayoutDashboard, Users, Calendar, DollarSign,
  BarChart2, Settings, Layers, Megaphone, UserCog,
  Plus, LogOut, ArrowRight
} from 'lucide-react'
import { useAuthStore } from '@/stores/authStore'
import toast from 'react-hot-toast'

interface CommandItem {
  id: string
  title: string
  subtitle: string
  category: 'Navigation' | 'Quick Actions' | 'Account'
  icon: React.ReactNode
  perform: () => void
}

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const navigate = useNavigate()
  const { logout } = useAuthStore()
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)

  const items: CommandItem[] = [
    // Navigation
    { id: 'nav-dashboard', title: 'Go to Dashboard', subtitle: 'Overview of ministry operations', category: 'Navigation', icon: <LayoutDashboard size={16} />, perform: () => navigate('/dashboard') },
    { id: 'nav-members', title: 'Go to Members', subtitle: 'Congregation member directory', category: 'Navigation', icon: <Users size={16} />, perform: () => navigate('/members') },
    { id: 'nav-departments', title: 'Go to Departments', subtitle: 'Ministry departments and teams', category: 'Navigation', icon: <Layers size={16} />, perform: () => navigate('/departments') },
    { id: 'nav-attendance', title: 'Go to Attendance & Events', subtitle: 'Service headcounts and events', category: 'Navigation', icon: <Calendar size={16} />, perform: () => navigate('/attendance') },
    { id: 'nav-finance', title: 'Go to Finance', subtitle: 'Tithes, offerings & expense logs', category: 'Navigation', icon: <DollarSign size={16} />, perform: () => navigate('/finance') },
    { id: 'nav-reports', title: 'Go to Reports', subtitle: 'CSV report exports', category: 'Navigation', icon: <BarChart2 size={16} />, perform: () => navigate('/reports') },
    { id: 'nav-announcements', title: 'Go to Announcements', subtitle: 'Congregation broadcasts', category: 'Navigation', icon: <Megaphone size={16} />, perform: () => navigate('/announcements') },
    { id: 'nav-staff', title: 'Go to Staff', subtitle: 'Staff and leader management', category: 'Navigation', icon: <UserCog size={16} />, perform: () => navigate('/staff') },
    { id: 'nav-settings', title: 'Go to Settings', subtitle: 'Branding and configuration', category: 'Navigation', icon: <Settings size={16} />, perform: () => navigate('/settings') },

    // Quick Actions
    { id: 'action-register', title: 'Register New Member', subtitle: 'Add a new visitor or member', category: 'Quick Actions', icon: <Plus size={16} />, perform: () => navigate('/members') },
    { id: 'action-event', title: 'Create Event', subtitle: 'Schedule a new service or meeting', category: 'Quick Actions', icon: <Calendar size={16} />, perform: () => navigate('/attendance') },
    { id: 'action-tx', title: 'Log Financial Transaction', subtitle: 'Record income or expense in Naira', category: 'Quick Actions', icon: <DollarSign size={16} />, perform: () => navigate('/finance') },

    // Account
    { id: 'account-logout', title: 'Sign Out', subtitle: 'End active session', category: 'Account', icon: <LogOut size={16} />, perform: () => { logout(); navigate('/login'); toast.success('Signed out'); } },
  ]

  const filtered = items.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  )

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex(prev => (prev + 1) % Math.max(1, filtered.length))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex(prev => (prev - 1 + filtered.length) % Math.max(1, filtered.length))
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault()
        filtered[selectedIndex].perform()
        onClose()
      } else if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, filtered, selectedIndex, onClose])

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 backdrop z-50 flex items-start justify-center pt-16 md:pt-24 px-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
          onClick={e => e.stopPropagation()}
          className="w-full max-w-xl glass-floating rounded-2xl overflow-hidden border border-slate-200/80"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {/* Input field */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--surface-2)]">
            <Search size={18} className="text-[var(--accent)] flex-shrink-0" />
            <input
              autoFocus
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Type a command or search section…"
              className="flex-1 bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none font-medium"
            />
            <kbd className="text-[10px] font-mono text-slate-400 bg-white border border-[var(--border)] px-1.5 py-0.5 rounded shadow-xs">
              ESC
            </kbd>
          </div>

          {/* Results list */}
          <div className="max-h-80 overflow-y-auto p-2 space-y-1">
            {filtered.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400 font-medium">
                No matching commands for "{query}"
              </div>
            ) : (
              filtered.map((item, index) => {
                const isSelected = index === selectedIndex
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      item.perform()
                      onClose()
                    }}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--accent-muted)] text-[var(--accent)] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        isSelected ? 'bg-[var(--accent)] text-white' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold truncate">{item.title}</p>
                        <p className="text-[11px] opacity-70 truncate font-medium">{item.subtitle}</p>
                      </div>
                    </div>
                    {isSelected && (
                      <ArrowRight size={14} className="flex-shrink-0 text-[var(--accent)]" />
                    )}
                  </button>
                )
              })
            )}
          </div>

          {/* Footer keyboard guide */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-t border-[var(--border-subtle)] text-[11px] text-slate-400 font-medium">
            <div className="flex items-center gap-3">
              <span><kbd className="font-mono bg-white border px-1 rounded">↑↓</kbd> Navigate</span>
              <span><kbd className="font-mono bg-white border px-1 rounded">↵</kbd> Select</span>
            </div>
            <span>Sanctuary360 Command Center</span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
