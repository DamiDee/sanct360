import { PageWrapper } from '@/components/layout/AppShell'
import { useDashboardSummary, useActivityFeed, useBirthdays } from '@/hooks/useDashboard'
import { useUpcomingEvents } from '@/hooks/useAttendance'
import { StatCard } from '@/components/ui/StatCard'
import { DonutChart } from '@/components/ui/DonutChart'
import { Avatar, AvatarStack } from '@/components/ui/Avatar'
import { JourneyBadge, Badge } from '@/components/ui/Badge'
import { LoadingState, ErrorState, EmptyState } from '@/components/ui/States'
import { formatCurrencyShort, formatDate, formatTimeAgo, formatDateTime } from '@/lib/utils'
import { motion } from 'framer-motion'
import {
  Users, Calendar, Building2, Shield, TrendingUp, Clock,
  MapPin, ChevronRight, Star, Bell, Gift, DollarSign, ClipboardList,
  ArrowRight, Zap
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import type { ActivityFeedItem } from '@/types'

export function DashboardPage() {
  const { data: summary, isLoading, error, refetch } = useDashboardSummary()
  const { data: feed } = useActivityFeed()
  const { data: birthdays } = useBirthdays()
  const { data: upcomingEvents } = useUpcomingEvents(3)
  const navigate = useNavigate()
  const { user } = useAuthStore()

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  if (isLoading) {
    return (
      <PageWrapper>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-[var(--border)] p-5">
              <div className="shimmer h-3 w-20 rounded-full mb-3" />
              <div className="shimmer h-8 w-14 rounded-lg mb-2" />
              <div className="shimmer h-3 w-24 rounded-full" />
            </div>
          ))}
        </div>
        <LoadingState rows={5} />
      </PageWrapper>
    )
  }

  if (error || !summary) {
    return <PageWrapper><ErrorState onRetry={() => refetch()} /></PageWrapper>
  }

  const { membershipStats, org, financeSummary, pendingJoinRequests, pendingServiceRequests } = summary

  const donutData = [
    { name: 'Adults', value: membershipStats.adults, color: 'var(--primary)' },
    { name: 'Children', value: membershipStats.children, color: 'var(--accent)' },
  ]

  const activityTypeIcon = (type: ActivityFeedItem['type']) => {
    if (type === 'join_request') return <Users size={13} />
    if (type === 'service_request') return <Star size={13} />
    return <Bell size={13} />
  }

  const activityStyle = (type: ActivityFeedItem['type']) => {
    if (type === 'join_request') return 'bg-[var(--primary-muted)] text-[var(--primary)]'
    if (type === 'service_request') return 'bg-amber-50 text-amber-600'
    return 'bg-[var(--danger-muted)] text-[var(--danger)]'
  }

  const journeyStages = [
    { stage: 'visitor' as const, count: membershipStats.visitors, color: '#7C3AED' },
    { stage: 'first_timer' as const, count: membershipStats.firstTimers, color: '#0EA5E9' },
    { stage: 'new_convert' as const, count: membershipStats.newConverts, color: '#D97706' },
    { stage: 'member' as const, count: membershipStats.members, color: '#0D9F6E' },
    { stage: 'worker' as const, count: membershipStats.workers, color: 'var(--primary)' },
  ]

  return (
    <PageWrapper>
      <div className="space-y-5">

        {/* ── Hero Card ───────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl text-white"
          style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1A3FAF 60%, #0E1F3A 100%)' }}
        >
          {/* Ambient decoration */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, rgba(79,99,210,0.3) 0%, transparent 60%)' }}
          />
          <div
            className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none opacity-20 animate-pulse-glow"
            style={{ background: 'radial-gradient(circle, #4F63D2, transparent 70%)', transform: 'translate(30%, -30%)' }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-4 p-5 md:p-6">
            <div className="flex-1">
              <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-2">{org.name}</p>
              <h2 className="text-xl md:text-2xl font-extrabold tracking-tight leading-tight mb-1">
                {greeting}, {user?.name?.split(' ')[0] ?? 'Pastor'} 👋
              </h2>
              <p className="text-white/60 text-sm flex items-center gap-1.5">
                <MapPin size={13} />
                {org.address}, {(org as any).city ?? ''}
              </p>
            </div>

            {/* Org pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { icon: <Shield size={12} />, label: 'Admins', value: summary.adminCount },
                { icon: <Calendar size={12} />, label: 'Events', value: summary.eventCount },
                { icon: <Building2 size={12} />, label: 'Depts', value: summary.departmentCount },
                { icon: <Users size={12} />, label: 'Members', value: membershipStats.total },
              ].map(p => (
                <div
                  key={p.label}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
                >
                  <span className="text-white/60">{p.icon}</span>
                  <span className="text-white font-bold text-sm">{p.value}</span>
                  <span className="text-white/50 text-xs">{p.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Key Stats Row ──────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
          <StatCard
            label="Total Members"
            value={membershipStats.total}
            sub="All stages"
            trend={8.2}
            icon={<Users size={15} />}
          />
          <StatCard
            label="This Week"
            value={summary.attendanceSummary.thisWeek}
            sub="Attendance"
            trend={summary.attendanceSummary.lastWeekGrowth}
            icon={<TrendingUp size={15} />}
          />
          <StatCard
            label="Monthly Income"
            value={formatCurrencyShort(financeSummary.totalIncome)}
            sub="vs ₦25M budget"
            icon={<DollarSign size={15} />}
            variant="brand"
          />
          <StatCard
            label="New Arrivals"
            value={membershipStats.visitors + membershipStats.firstTimers}
            sub="Visitors & first timers"
            icon={<Star size={15} />}
            trend={12.4}
          />
        </div>

        {/* ── Action alerts ─────────────────────────────────────── */}
        {(pendingJoinRequests > 0 || pendingServiceRequests > 0) && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="flex flex-wrap gap-3"
          >
            {pendingJoinRequests > 0 && (
              <button
                onClick={() => navigate('/members')}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:shadow-md group"
                style={{ background: 'var(--primary-muted)', color: 'var(--primary)' }}
              >
                <div className="w-2 h-2 rounded-full bg-[var(--primary)] animate-pulse" />
                {pendingJoinRequests} member{pendingJoinRequests !== 1 ? 's' : ''} need follow-up
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            )}
            {pendingServiceRequests > 0 && (
              <button
                onClick={() => navigate('/members')}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:shadow-md group"
                style={{ background: 'var(--warning-muted)', color: 'var(--warning)' }}
              >
                <div className="w-2 h-2 rounded-full bg-[var(--warning)] animate-pulse" />
                {pendingServiceRequests} service request{pendingServiceRequests !== 1 ? 's' : ''} pending
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            )}
          </motion.div>
        )}

        {/* ── Main Grid ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          {/* Left: 2-column */}
          <div className="xl:col-span-2 space-y-5">

            {/* Upcoming event */}
            {summary.upcomingEvent && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="rounded-2xl p-5 relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, var(--accent) 0%, #667eea 100%)' }}
              >
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10 pointer-events-none"
                  style={{ background: 'radial-gradient(circle, white, transparent)', transform: 'translate(30%, -30%)' }} />
                <div className="relative z-10 flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Clock size={13} className="text-white/70" />
                      <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">Next Event</span>
                    </div>
                    <h3 className="text-white font-bold text-lg mb-1.5 leading-tight">{summary.upcomingEvent.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-white/80 text-sm">
                      <span>{formatDateTime(summary.upcomingEvent.startDate)}</span>
                      <span className="w-1 h-1 rounded-full bg-white/40" />
                      <span className="flex items-center gap-1"><MapPin size={12} />{summary.upcomingEvent.location}</span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white/90 border border-white/20 hover:bg-white/15 hover:text-white flex-shrink-0"
                    onClick={() => navigate('/attendance')}
                  >
                    View all
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Activity feed */}
            <div className="bg-white rounded-2xl border border-[var(--border)] shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-subtle)]">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 tracking-tight">Activity Feed</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Recent requests and notifications</p>
                </div>
                <div className="flex gap-1.5">
                  {pendingJoinRequests > 0 && (
                    <Badge variant="brand" size="sm">{pendingJoinRequests} joining</Badge>
                  )}
                  {pendingServiceRequests > 0 && (
                    <Badge variant="warning" size="sm">{pendingServiceRequests} service</Badge>
                  )}
                </div>
              </div>

              <div className="divide-y divide-[var(--border-subtle)]">
                {(feed ?? []).slice(0, 8).map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.035 }}
                    className="flex items-start gap-3 px-5 py-3.5 transition-colors cursor-pointer"
                    style={{ transition: 'background 0.15s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface-2)')}
                    onMouseLeave={e => (e.currentTarget.style.background = '')}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${activityStyle(item.type)}`}>
                      {activityTypeIcon(item.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-700 leading-snug font-medium">{item.description}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{formatTimeAgo(item.timestamp)}</p>
                    </div>
                    {!item.isRead && (
                      <div className="w-2 h-2 rounded-full bg-[var(--accent)] flex-shrink-0 mt-2" />
                    )}
                  </motion.div>
                ))}
              </div>

              {(feed?.length ?? 0) === 0 && (
                <EmptyState
                  title="No recent activity"
                  description="Ministry activity will appear here."
                  compact
                />
              )}
            </div>

            {/* Quick actions */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Register Member', icon: <Users size={18} />, color: 'var(--primary)', bg: 'var(--primary-muted)', to: '/members' },
                { label: 'Record Attendance', icon: <ClipboardList size={18} />, color: '#0D9F6E', bg: 'var(--success-muted)', to: '/attendance' },
                { label: 'Log Transaction', icon: <DollarSign size={18} />, color: 'var(--accent)', bg: 'var(--accent-muted)', to: '/finance' },
              ].map((action, i) => (
                <motion.button
                  key={action.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.06 }}
                  whileHover={{ y: -2 }}
                  onClick={() => navigate(action.to)}
                  className="flex flex-col items-center gap-2.5 p-4 bg-white border border-[var(--border)] rounded-2xl transition-all hover:shadow-md group text-center"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ background: action.bg, color: action.color }}
                  >
                    {action.icon}
                  </div>
                  <span className="text-xs font-bold text-slate-700 leading-tight">{action.label}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Right: Widgets */}
          <div className="space-y-4">

            {/* Donut */}
            <div className="bg-white rounded-2xl border border-[var(--border)] shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900 tracking-tight">Demographics</h3>
                <span className="text-xs text-slate-400 font-medium">All time</span>
              </div>
              <DonutChart
                data={donutData}
                centerValue={membershipStats.total}
                centerLabel="Total"
                size={170}
                showLegend
              />
            </div>

            {/* Journey breakdown */}
            <div className="bg-white rounded-2xl border border-[var(--border)] shadow-sm p-5">
              <h3 className="text-sm font-bold text-slate-900 tracking-tight mb-4">Member Journey</h3>
              <div className="space-y-3">
                {journeyStages.map(({ stage, count, color }) => (
                  <div key={stage} className="flex items-center gap-3">
                    <JourneyBadge stage={stage} size="sm" />
                    <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: color }}
                        initial={{ width: 0 }}
                        animate={{ width: membershipStats.total > 0 ? `${(count / membershipStats.total) * 100}%` : '0%' }}
                        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
                      />
                    </div>
                    <span className="text-sm font-bold text-slate-800 w-6 text-right">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Birthdays */}
            <div className="bg-white rounded-2xl border border-[var(--border)] shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Gift size={15} className="text-pink-400" />
                  <h3 className="text-sm font-bold text-slate-900 tracking-tight">Birthdays</h3>
                </div>
                <span className="text-xs text-slate-400 font-medium">{birthdays?.length ?? 0} this week</span>
              </div>
              <div className="space-y-3">
                {(birthdays ?? []).slice(0, 5).map(b => (
                  <div key={b.memberId} className="flex items-center gap-3">
                    <Avatar name={b.name} src={b.avatarUrl} size={32} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">{b.name}</p>
                      <p className="text-xs text-slate-400">{formatDate(b.dateOfBirth)}</p>
                    </div>
                    <JourneyBadge stage={b.journeyStage} size="xs" />
                  </div>
                ))}
              </div>
              {(!birthdays || birthdays.length === 0) && (
                <p className="text-xs text-slate-400 text-center py-3">No birthdays scheduled for this week</p>
              )}
            </div>

            {/* Recent Signups */}
            <div className="bg-white rounded-2xl border border-[var(--border)] shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900 tracking-tight">Recent Signups</h3>
                <button
                  onClick={() => navigate('/members')}
                  className="text-xs text-[var(--accent)] hover:text-[var(--primary)] font-semibold flex items-center gap-0.5 transition-colors"
                >
                  View all <ChevronRight size={12} />
                </button>
              </div>
              <AvatarStack
                names={summary.recentSignups.map(m => `${m.firstName} ${m.lastName}`)}
                srcs={summary.recentSignups.map(m => m.avatarUrl)}
                size={36}
                max={7}
              />
              <p className="text-xs text-slate-500 mt-3 font-medium">
                {summary.recentSignups.length} new registrations in the last 2 weeks
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
