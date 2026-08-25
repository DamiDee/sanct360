import { useState, useEffect } from 'react'
import { PageWrapper } from '@/components/layout/AppShell'
import { useMembers } from '@/hooks/useMembers'
import { Avatar } from '@/components/ui/Avatar'
import { JourneyBadge, Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { LoadingState, ErrorState, EmptyState } from '@/components/ui/States'
import { PageHeader } from '@/components/ui/PageHeader'
import { MemberDrawer } from '@/components/members/MemberDrawer'
import { RegisterMemberModal } from '@/components/members/RegisterMemberModal'
import { formatDate } from '@/lib/utils'
import { motion } from 'framer-motion'
import { Search, Plus, Users } from 'lucide-react'
import type { JourneyStage } from '@/types'
import { useSearchParams } from 'react-router-dom'

const STAGE_FILTERS: Array<{ label: string; value: JourneyStage | 'all' }> = [
  { label: 'All', value: 'all' },
  { label: 'Visitors', value: 'visitor' },
  { label: 'First Timers', value: 'first_timer' },
  { label: 'New Converts', value: 'new_convert' },
  { label: 'Members', value: 'member' },
  { label: 'Workers', value: 'worker' },
]

export function MembersPage() {
  const [searchParams] = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('search') ?? '')
  const [stageFilter, setStageFilter] = useState<JourneyStage | 'all'>('all')
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null)
  const [showRegisterModal, setShowRegisterModal] = useState(false)

  const { data, isLoading, error, refetch } = useMembers({
    search: search || undefined,
    journeyStage: stageFilter,
  })

  const members = data?.data ?? []
  const total = data?.total ?? 0

  if (error) return <PageWrapper><ErrorState onRetry={refetch} /></PageWrapper>

  return (
    <PageWrapper>
      <div className="space-y-5">
        {/* Header */}
        <PageHeader
          title={`Members · ${total}`}
          subtitle="Manage your congregation directory across all journey stages"
          actions={
            <Button
              onClick={() => setShowRegisterModal(true)}
              icon={<Plus size={16} />}
              id="btn-register-member"
            >
              Register Member
            </Button>
          }
        />

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <div className="relative flex-1 max-w-sm">
            <Input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name, phone, email…"
              leftIcon={<Search size={15} />}
              className="h-9"
            />
          </div>

          <div className="flex gap-1.5 flex-wrap">
            {STAGE_FILTERS.map(f => (
              <button
                key={f.value}
                onClick={() => setStageFilter(f.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  stageFilter === f.value
                    ? 'bg-[var(--sidebar-bg)] text-white'
                    : 'bg-white border border-[var(--border)] text-slate-600 hover:border-[var(--accent-muted)] hover:text-[var(--accent)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-[var(--border)] shadow-sm overflow-hidden">
          {/* Header row */}
          <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-[var(--border-subtle)] bg-[var(--surface-2)]">
            {['Member', 'Stage', 'Phone', 'Joined', 'Status'].map((h, i) => (
              <div
                key={h}
                className={`text-xs font-bold text-slate-400 uppercase tracking-wider ${
                  i === 0 ? 'col-span-4' :
                  i === 1 ? 'col-span-2' :
                  i === 2 ? 'col-span-2 hidden md:block' :
                  i === 3 ? 'col-span-2 hidden lg:block' :
                  'col-span-2 hidden lg:block'
                }`}
              >
                {h}
              </div>
            ))}
          </div>

          {isLoading && <LoadingState rows={10} />}

          {!isLoading && members.length === 0 && (
            <EmptyState
              title="No members found"
              description={
                search
                  ? `No results for "${search}". Try a different search term.`
                  : 'Register your first member to get started.'
              }
              icon={<Users size={24} />}
              action={
                !search
                  ? { label: 'Register Member', onClick: () => setShowRegisterModal(true), icon: <Plus size={14} /> }
                  : undefined
              }
              compact
            />
          )}

          <div className="divide-y divide-[var(--border-subtle)]">
            {members.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.02, 0.3), duration: 0.2 }}
                onClick={() => setSelectedMemberId(member.id)}
                className="grid grid-cols-12 gap-4 px-5 py-3.5 cursor-pointer items-center group"
                style={{ transition: 'background 0.12s' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface-2)')}
                onMouseLeave={e => (e.currentTarget.style.background = '')}
              >
                <div className="col-span-4 flex items-center gap-3 min-w-0">
                  <Avatar name={`${member.firstName} ${member.lastName}`} src={member.avatarUrl} size={36} />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {member.firstName} {member.lastName}
                    </p>
                    <p className="text-xs text-slate-400 font-mono tracking-wide">{member.membershipId}</p>
                  </div>
                </div>

                <div className="col-span-2">
                  <JourneyBadge stage={member.journeyStage} size="sm" />
                </div>

                <div className="col-span-2 hidden md:block">
                  <span className="text-sm text-slate-600 font-medium">{member.phone}</span>
                </div>

                <div className="col-span-2 hidden lg:block">
                  <span className="text-sm text-slate-500">{formatDate(member.dateJoined)}</span>
                </div>

                <div className="col-span-2 hidden lg:block">
                  <Badge variant={member.isActive ? 'success' : 'default'} dot size="sm">
                    {member.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <MemberDrawer
        memberId={selectedMemberId}
        isOpen={!!selectedMemberId}
        onClose={() => setSelectedMemberId(null)}
      />

      {showRegisterModal && (
        <RegisterMemberModal onClose={() => setShowRegisterModal(false)} />
      )}
    </PageWrapper>
  )
}
