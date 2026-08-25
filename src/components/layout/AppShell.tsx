import { Outlet, Navigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Sidebar, MobileSidebar } from './Sidebar'
import { Header } from './Header'
import { CommandPalette } from './CommandPalette'
import { useAuthStore } from '@/stores/authStore'
import { motion, AnimatePresence } from 'framer-motion'

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  '/dashboard':    { title: 'Dashboard', subtitle: 'Overview of your ministry operations' },
  '/members':      { title: 'Members', subtitle: 'Manage your congregation directory' },
  '/departments':  { title: 'Departments', subtitle: 'Ministry departments & teams' },
  '/attendance':   { title: 'Attendance & Events', subtitle: 'Track services and record headcounts' },
  '/finance':      { title: 'Finance', subtitle: 'Income, expenses, and budget tracking' },
  '/reports':      { title: 'Reports', subtitle: 'Generate and export ministry reports' },
  '/announcements':{ title: 'Announcements', subtitle: 'Broadcast messages to your congregation' },
  '/staff':        { title: 'Staff Management', subtitle: 'Manage your ministry team' },
  '/settings':     { title: 'Settings', subtitle: 'Configure your organization' },
}

export function AppShell() {
  const { isAuthenticated } = useAuthStore()
  const location = useLocation()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false)

  // Global Keyboard Shortcut Listener for ⌘K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault()
        setCommandPaletteOpen(prev => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Close drawers on route change
  useEffect(() => {
    setMobileNavOpen(false)
    setCommandPaletteOpen(false)
  }, [location.pathname])

  // Lock body scroll when drawer or palette is open
  useEffect(() => {
    if (mobileNavOpen || commandPaletteOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileNavOpen, commandPaletteOpen])

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  const pageInfo = PAGE_TITLES[location.pathname]

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--bg)' }}>
      {/* Desktop sidebar */}
      <Sidebar />

      {/* Mobile sidebar */}
      <MobileSidebar
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />

      {/* Global Command Palette (⌘K) */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header
          title={pageInfo?.title}
          subtitle={pageInfo?.subtitle}
          onMenuClick={() => setMobileNavOpen(true)}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        />

        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            className="flex-1 overflow-y-auto"
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  )
}

interface PageWrapperProps {
  children: React.ReactNode
  className?: string
  narrow?: boolean
}

export function PageWrapper({ children, className, narrow }: PageWrapperProps) {
  return (
    <div className={`px-4 py-5 md:px-6 md:py-6 mx-auto ${narrow ? 'max-w-4xl' : 'max-w-screen-2xl'} ${className ?? ''}`}>
      {children}
    </div>
  )
}
