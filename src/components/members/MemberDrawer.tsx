import { motion, AnimatePresence } from 'framer-motion'
import { X, Phone, Mail, MapPin, Calendar, CheckCircle2, MessageSquare, ExternalLink } from 'lucide-react'
import { useMember } from '@/hooks/useMembers'
import { Avatar } from '@/components/ui/Avatar'
import { JourneyBadge, Badge } from '@/components/ui/Badge'
import { LoadingState, ErrorState } from '@/components/ui/States'
import { formatDate } from '@/lib/utils'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import type { JourneyStage } from '@/types'

interface MemberDrawerProps {
  memberId: string | null
  isOpen: boolean
  onClose: () => void
}

const STAGE_ORDER: JourneyStage[] = ['visitor', 'first_timer', 'new_convert', 'member', 'worker']
const STAGE_LABELS: Record<JourneyStage, string> = {
  visitor: 'Visitor',
  first_timer: 'First Timer',
  new_convert: 'New Convert',
  member: 'Member',
  worker: 'Worker',
}

export function MemberDrawer({ memberId, isOpen, onClose }: MemberDrawerProps) {
  const { data: member, isLoading, error } = useMember(memberId ?? '')
  const [activeTab, setActiveTab] = useState<'profile' | 'journey' | 'timeline'>('profile')

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 backdrop z-40"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)] flex-shrink-0">
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">Member Profile</h2>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-xl hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={16} className="text-slate-500" />
              </button>
            </div>

            {isLoading && <LoadingState rows={5} type="minimal" />}
            {error && <ErrorState message="Couldn't load this member profile." />}

            {member && (
              <>
                {/* Member Identity Header */}
                <div className="px-6 py-5 border-b border-[var(--border-subtle)] bg-[var(--surface-2)] flex-shrink-0">
                  <div className="flex items-start gap-4">
                    <Avatar name={`${member.firstName} ${member.lastName}`} src={member.avatarUrl} size={56} />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-slate-900 tracking-tight leading-snug">
                        {member.firstName} {member.lastName}
                      </h3>
                      <p className="text-xs text-slate-400 font-mono tracking-wide mb-2.5">{member.membershipId}</p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <JourneyBadge stage={member.journeyStage} />
                        <Badge variant={member.isActive ? 'success' : 'default'} dot size="sm">
                          {member.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Quick Action Contact Bar */}
                  <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-[var(--border-subtle)]">
                    <a
                      href={`tel:${member.phone}`}
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white border border-[var(--border)] text-slate-700 hover:text-[var(--accent)] hover:border-[var(--accent-muted)] transition-all text-xs font-semibold shadow-xs"
                    >
                      <Phone size={13} /> Call
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white border border-[var(--border)] text-slate-700 hover:text-[var(--accent)] hover:border-[var(--accent-muted)] transition-all text-xs font-semibold shadow-xs"
                    >
                      <Mail size={13} /> Email
                    </a>
                    <a
                      href={`https://wa.me/${member.phone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white border border-[var(--border)] text-slate-700 hover:text-[var(--success)] hover:border-emerald-200 transition-all text-xs font-semibold shadow-xs"
                    >
                      <MessageSquare size={13} /> WhatsApp
                    </a>
                  </div>
                </div>

                {/* Navigation Tabs */}
                <div className="flex border-b border-[var(--border-subtle)] flex-shrink-0 px-6">
                  {(['profile', 'journey', 'timeline'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={cn(
                        'px-1 py-3 mr-6 text-xs font-bold border-b-2 transition-all capitalize tracking-wider cursor-pointer',
                        activeTab === tab
                          ? 'border-[var(--accent)] text-[var(--accent)]'
                          : 'border-transparent text-slate-400 hover:text-slate-700'
                      )}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <div className="flex-1 overflow-y-auto">
                  {activeTab === 'profile' && (
                    <div className="px-6 py-4 space-y-4">
                      <Section title="Contact Details">
                        <Field icon={<Phone size={14} />} label="Phone" value={member.phone} />
                        <Field icon={<Mail size={14} />} label="Email" value={member.email} />
                        <Field icon={<MapPin size={14} />} label="Address" value={`${member.address}, ${member.city}, ${member.state}`} />
                      </Section>
                      <Section title="Personal Information">
                        <Field label="Gender" value={member.gender} className="capitalize" />
                        {member.dateOfBirth && <Field icon={<Calendar size={14} />} label="Date of Birth" value={formatDate(member.dateOfBirth)} />}
                        {member.maritalStatus && <Field label="Marital Status" value={member.maritalStatus} className="capitalize" />}
                        {member.occupation && <Field label="Occupation" value={member.occupation} />}
                      </Section>
                      <Section title="Ministry & Discipleship">
                        <Field label="Date Joined" value={formatDate(member.dateJoined)} />
                        {member.salvationDate && <Field label="Salvation Date" value={formatDate(member.salvationDate)} />}
                        {member.baptismStatus && (
                          <Field label="Baptism Status" value={member.baptismStatus.replace(/_/g, ' ')} className="capitalize" />
                        )}
                        {member.foundationClassCompleted !== undefined && (
                          <Field label="Foundation Class" value={member.foundationClassCompleted ? 'Completed ✓' : 'In Progress'} />
                        )}
                      </Section>
                      {member.emergencyContact && (
                        <Section title="Emergency Contact">
                          <Field label="Name" value={member.emergencyContact.name} />
                          <Field label="Relationship" value={member.emergencyContact.relationship} />
                          <Field icon={<Phone size={14} />} label="Phone" value={member.emergencyContact.phone} />
                        </Section>
                      )}
                    </div>
                  )}

                  {activeTab === 'journey' && (
                    <div className="px-6 py-5">
                      <p className="text-xs text-slate-500 mb-5 font-medium leading-relaxed">
                        Member journey tracks spiritual progression over time. Each stage advancement is permanently recorded.
                      </p>

                      {/* Horizontal Stage Machine */}
                      <div className="flex items-center mb-6 overflow-x-auto pb-2">
                        {STAGE_ORDER.map((stage, i) => {
                          const currentIdx = STAGE_ORDER.indexOf(member.journeyStage)
                          const isPast = i < currentIdx
                          const isCurrent = i === currentIdx
                          const isFuture = i > currentIdx

                          return (
                            <div key={stage} className="flex items-center flex-shrink-0">
                              <div className="flex flex-col items-center">
                                <div className={cn(
                                  'w-9 h-9 rounded-full flex items-center justify-center border-2 text-xs font-extrabold transition-all',
                                  isPast && 'bg-[var(--accent)] border-[var(--accent)] text-white',
                                  isCurrent && 'bg-slate-900 border-slate-900 text-white ring-4 ring-[var(--accent-muted)]',
                                  isFuture && 'bg-white border-[var(--border)] text-slate-300'
                                )}>
                                  {isPast ? <CheckCircle2 size={16} /> : i + 1}
                                </div>
                                <span className={cn(
                                  'text-[10px] mt-1.5 font-bold text-center max-w-14 leading-tight',
                                  isCurrent ? 'text-slate-900' :
                                  isPast ? 'text-[var(--accent)]' : 'text-slate-300'
                                )}>
                                  {STAGE_LABELS[stage]}
                                </span>
                              </div>
                              {i < STAGE_ORDER.length - 1 && (
                                <div className={cn(
                                  'h-0.5 w-7 mx-1 flex-shrink-0',
                                  i < currentIdx ? 'bg-[var(--accent)]' : 'bg-slate-200'
                                )} />
                              )}
                            </div>
                          )
                        })}
                      </div>

                      {/* History list */}
                      <div className="space-y-3">
                        {[...member.journeyHistory].reverse().map((transition, i) => (
                          <div key={i} className="flex items-start gap-3 p-3.5 bg-[var(--surface-2)] rounded-2xl border border-[var(--border-subtle)]">
                            <div className="w-8 h-8 rounded-xl bg-white border border-[var(--border-subtle)] flex items-center justify-center flex-shrink-0 text-[var(--accent)]">
                              <CheckCircle2 size={15} />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-900">
                                {transition.from ? `${STAGE_LABELS[transition.from]} → ` : ''}
                                {STAGE_LABELS[transition.to]}
                              </p>
                              <p className="text-[11px] text-slate-400 mt-0.5 font-medium">{formatDate(transition.date)}</p>
                              {transition.notes && (
                                <p className="text-xs text-slate-600 mt-1 italic">"{transition.notes}"</p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'timeline' && (
                    <div className="px-6 py-12 text-center">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Activity History</p>
                      <p className="text-sm text-slate-500 mt-1 font-medium">No recent activity logs for this member.</p>
                    </div>
                  )}
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{title}</h4>
      <div className="bg-[var(--surface-2)] rounded-2xl p-4 space-y-3 border border-[var(--border-subtle)]">
        {children}
      </div>
    </div>
  )
}

function Field({ label, value, icon, className }: { label: string; value: string; icon?: React.ReactNode; className?: string }) {
  return (
    <div className="flex items-start gap-2.5">
      {icon && <span className="text-slate-400 mt-0.5 flex-shrink-0">{icon}</span>}
      <div className="flex-1 min-w-0">
        <p className="text-[11px] text-slate-400 font-semibold">{label}</p>
        <p className={cn('text-xs text-slate-800 font-bold', className)}>{value}</p>
      </div>
    </div>
  )
}
