import { Bell, Search, Menu, Command } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Avatar } from '@/components/ui/Avatar'
import { useAuthStore } from '@/stores/authStore'

interface HeaderProps {
  title?: string
  subtitle?: string
  actions?: React.ReactNode
  onMenuClick?: () => void
  onOpenCommandPalette?: () => void
}

export function Header({ title, subtitle, actions, onMenuClick, onOpenCommandPalette }: HeaderProps) {
  const { user } = useAuthStore()
  const [searchValue, setSearchValue] = useState('')
  const navigate = useNavigate()

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <header
      className="h-14 bg-white px-4 md:px-6 flex items-center gap-3 flex-shrink-0"
      style={{ borderBottom: '1px solid var(--border-subtle)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center transition-colors hover:bg-slate-100 text-slate-600 cursor-pointer"
        aria-label="Open navigation"
      >
        <Menu size={19} />
      </button>

      {/* Page title — desktop */}
      <div className="flex-1 min-w-0 hidden md:block">
        {title ? (
          <div>
            <h1 className="text-sm font-bold text-slate-900 leading-none tracking-tight">{title}</h1>
            {subtitle && <p className="text-xs text-slate-500 mt-0.5 font-medium">{subtitle}</p>}
          </div>
        ) : (
          <div>
            <h1 className="text-sm font-bold text-slate-900 leading-none tracking-tight">
              {greeting}, {user?.name?.split(' ')[0] ?? 'Pastor'}
            </h1>
            <p className="text-xs text-slate-400 mt-0.5 font-medium">
              {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
          </div>
        )}
      </div>

      {/* Mobile: logo placeholder */}
      <div className="flex-1 md:hidden">
        <p className="text-sm font-bold text-slate-900 tracking-tight">Sanctuary360</p>
      </div>

      {/* Quick Search & Command Palette trigger button */}
      <div className="relative hidden sm:block">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className={cn(
            'flex items-center gap-2.5 h-9 px-3.5 rounded-xl border text-sm transition-all duration-200 cursor-pointer select-none',
            'w-52 border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--accent-muted)] hover:bg-white text-slate-400 hover:text-slate-600'
          )}
        >
          <Search size={14} className="text-slate-400 flex-shrink-0" />
          <span className="flex-1 text-left text-xs font-medium text-slate-400 truncate">Quick search / ⌘K</span>
          <kbd className="text-[10px] text-slate-400 bg-white border border-[var(--border)] px-1.5 py-0.5 rounded font-mono hidden lg:inline-block shadow-2xs">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {actions}

        {/* Notification bell */}
        <button
          className="relative w-9 h-9 rounded-xl border border-[var(--border)] bg-white hover:bg-slate-50 flex items-center justify-center transition-colors text-slate-500 hover:text-slate-700 cursor-pointer"
          title="Notifications"
          aria-label="View notifications"
        >
          <Bell size={16} />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[var(--danger)] ring-1 ring-white" />
        </button>

        {/* Avatar */}
        <Avatar name={user?.name ?? 'User'} src={user?.avatarUrl} size={32} />
      </div>
    </header>
  )
}
