import { useState } from 'react'
import { PageWrapper } from '@/components/layout/AppShell'
import { useEvents, useAttendanceSummary, useCreateEvent, useRecordBulkAttendance } from '@/hooks/useAttendance'
import { StatCard } from '@/components/ui/StatCard'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { LoadingState, ErrorState, EmptyState } from '@/components/ui/States'
import { PageHeader } from '@/components/ui/PageHeader'
import { formatDateTime } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Plus, TrendingUp, Users, MapPin, Clock, X, CheckCircle2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import type { ChurchEvent, EventType } from '@/types'
import type { BadgeVariant } from '@/components/ui/Badge'

const EVENT_TYPE_LABELS: Record<EventType, string> = {
  sunday_service: 'Sunday Service',
  midweek_service: 'Midweek Service',
  prayer_meeting: 'Prayer Meeting',
  youth_service: 'Youth Service',
  choir_rehearsal: 'Choir Rehearsal',
  workers_meeting: 'Workers Meeting',
  conference: 'Conference',
  outreach: 'Outreach',
  other: 'Other',
}

const EVENT_TYPE_COLORS: Record<EventType, BadgeVariant> = {
  sunday_service: 'brand',
  midweek_service: 'info',
  prayer_meeting: 'info',
  youth_service: 'purple',
  choir_rehearsal: 'warning',
  workers_meeting: 'navy',
  conference: 'success',
  outreach: 'danger',
  other: 'default',
}

export function AttendancePage() {
  const { data: events, isLoading: eventsLoading, error: eventsError, refetch } = useEvents()
  const { data: summary, isLoading: summaryLoading } = useAttendanceSummary()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showRecordModal, setShowRecordModal] = useState<ChurchEvent | null>(null)

  if (eventsError) return <PageWrapper><ErrorState onRetry={refetch} /></PageWrapper>

  const upcoming = events?.filter(e => new Date(e.startDate) >= new Date()) ?? []
  const past = events?.filter(e => new Date(e.startDate) < new Date()) ?? []

  return (
    <PageWrapper>
      <div className="space-y-5">
        <PageHeader
          title="Attendance & Events"
          subtitle="Track all church events, services, and congregation headcounts"
          actions={
            <Button onClick={() => setShowCreateModal(true)} icon={<Plus size={16} />} id="btn-create-event">
              Create Event
            </Button>
          }
        />

        {/* Summary stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
          <StatCard label="Today" value={summary?.today ?? 0} sub="Attendance" loading={summaryLoading} icon={<Users size={15} />} />
          <StatCard label="This Week" value={summary?.thisWeek ?? 0} trend={summary?.lastWeekGrowth} sub="vs last week" loading={summaryLoading} icon={<TrendingUp size={15} />} />
          <StatCard label="This Month" value={summary?.thisMonth ?? 0} trend={summary?.lastMonthGrowth} loading={summaryLoading} icon={<Calendar size={15} />} />
          <StatCard label="Scheduled" value={events?.length ?? 0} sub="Total events" loading={eventsLoading} icon={<Calendar size={15} />} />
        </div>

        {/* Upcoming events */}
        <div className="bg-white rounded-2xl border border-[var(--border)] shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-subtle)]">
            <h2 className="text-sm font-bold text-slate-900 tracking-tight">Upcoming Events</h2>
            <Badge variant="accent" size="sm">{upcoming.length} scheduled</Badge>
          </div>

          {eventsLoading && <LoadingState rows={5} />}

          {!eventsLoading && upcoming.length === 0 && (
            <EmptyState
              title="No upcoming events"
              description="Create your first event to get started tracking attendance."
              icon={<Calendar size={24} />}
              action={{ label: 'Create Event', onClick: () => setShowCreateModal(true), icon: <Plus size={14} /> }}
              compact
            />
          )}

          <div className="divide-y divide-[var(--border-subtle)]">
            {upcoming.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-4 px-5 py-4 cursor-pointer group transition-colors"
                style={{ transition: 'background 0.12s' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface-2)')}
                onMouseLeave={e => (e.currentTarget.style.background = '')}
              >
                {/* Date bubble */}
                <div
                  className="w-12 h-12 rounded-xl flex flex-col items-center justify-center flex-shrink-0 shadow-sm"
                  style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1A3FAF 100%)' }}
                >
                  <span className="text-white/60 text-[10px] font-bold leading-none tracking-widest">
                    {new Date(event.startDate).toLocaleDateString('en-GB', { month: 'short' }).toUpperCase()}
                  </span>
                  <span className="text-white font-extrabold text-lg leading-tight mt-0.5">
                    {new Date(event.startDate).getDate()}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-bold text-slate-900 truncate">{event.title}</p>
                    <Badge variant={EVENT_TYPE_COLORS[event.type]} size="xs">
                      {EVENT_TYPE_LABELS[event.type]}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {new Date(event.startDate).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={12} />
                      {event.location}
                    </span>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowRecordModal(event)}
                  className="opacity-90 group-hover:opacity-100 transition-opacity"
                >
                  Record
                </Button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Past events */}
        {past.length > 0 && (
          <div className="bg-white rounded-2xl border border-[var(--border)] shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--border-subtle)]">
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">Past Events</h2>
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              {past.slice(0, 5).map(event => (
                <div key={event.id} className="flex items-center gap-4 px-5 py-3.5 opacity-75">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex flex-col items-center justify-center flex-shrink-0">
                    <span className="text-slate-400 text-[10px] font-bold leading-none">
                      {new Date(event.startDate).toLocaleDateString('en-GB', { month: 'short' }).toUpperCase()}
                    </span>
                    <span className="text-slate-700 font-bold text-sm leading-tight">{new Date(event.startDate).getDate()}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-700">{event.title}</p>
                    <p className="text-xs text-slate-400">{formatDateTime(event.startDate)}</p>
                  </div>
                  <Badge variant={EVENT_TYPE_COLORS[event.type]} size="xs">
                    {EVENT_TYPE_LABELS[event.type]}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {showCreateModal && <CreateEventModal onClose={() => setShowCreateModal(false)} />}
      {showRecordModal && <RecordAttendanceModal event={showRecordModal} onClose={() => setShowRecordModal(null)} />}
    </PageWrapper>
  )
}

function CreateEventModal({ onClose }: { onClose: () => void }) {
  const { mutateAsync: createEvent, isPending } = useCreateEvent()
  const { register, handleSubmit, formState: { errors } } = useForm<EventFields>({
    resolver: zodResolver(eventSchema),
    defaultValues: { type: 'sunday_service', recurrence: 'weekly' },
  })

  const onSubmit = async (data: EventFields) => {
    try {
      await createEvent({
        ...data,
        startDate: new Date(data.startDate).toISOString(),
        endDate: new Date(data.endDate).toISOString(),
      })
      toast.success('Event created successfully!')
      onClose()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed to create event')
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 backdrop z-50 flex items-center justify-center p-4"
        onClick={e => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
          className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)]">
            <h2 className="text-sm font-bold text-slate-900 tracking-tight">Create New Event</h2>
            <button onClick={onClose} className="w-8 h-8 rounded-xl hover:bg-slate-100 flex items-center justify-center transition-colors">
              <X size={16} className="text-slate-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
            <Input {...register('title')} label="Event Title" placeholder="Sunday Morning Service" error={errors.title?.message} required />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5 tracking-tight">Type <span className="text-[var(--danger)]">*</span></label>
                <select {...register('type')} className="w-full h-11 px-3.5 rounded-[10px] border border-[var(--border)] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[var(--accent)] font-medium">
                  {Object.entries(EVENT_TYPE_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5 tracking-tight">Recurrence</label>
                <select {...register('recurrence')} className="w-full h-11 px-3.5 rounded-[10px] border border-[var(--border)] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[var(--accent)] font-medium">
                  <option value="none">One-time</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            </div>

            <Input {...register('location')} label="Location" placeholder="12 Bode Thomas Street, Surulere" error={errors.location?.message} required />

            <div className="grid grid-cols-2 gap-3">
              <Input {...register('startDate')} label="Start Date & Time" type="datetime-local" error={errors.startDate?.message} required />
              <Input {...register('endDate')} label="End Date & Time" type="datetime-local" error={errors.endDate?.message} required />
            </div>
          </form>

          <div className="flex gap-3 px-6 py-4 border-t border-[var(--border-subtle)] bg-[var(--surface-2)]">
            <Button variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
            <Button onClick={handleSubmit(onSubmit)} loading={isPending} className="flex-1">Create Event</Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

const eventSchema = z.object({
  title: z.string().min(3, 'Title required'),
  type: z.enum(['sunday_service', 'midweek_service', 'prayer_meeting', 'youth_service', 'choir_rehearsal', 'workers_meeting', 'conference', 'outreach', 'other']),
  location: z.string().min(3, 'Location required'),
  startDate: z.string().min(1, 'Start date required'),
  endDate: z.string().min(1, 'End date required'),
  recurrence: z.enum(['none', 'weekly', 'monthly']),
  description: z.string().optional(),
})
type EventFields = z.infer<typeof eventSchema>

const attendanceSchema = z.object({
  totalAdults: z.coerce.number().min(0, 'Enter a valid count'),
  totalChildren: z.coerce.number().min(0, 'Enter a valid count'),
})
type AttendanceFields = z.infer<typeof attendanceSchema>

function RecordAttendanceModal({ event, onClose }: { event: ChurchEvent; onClose: () => void }) {
  const { mutateAsync: recordAttendance, isPending, isSuccess } = useRecordBulkAttendance()
  const { register, handleSubmit, watch, formState: { errors } } = useForm<AttendanceFields>({
    resolver: zodResolver(attendanceSchema),
    defaultValues: { totalAdults: 0, totalChildren: 0 },
  })

  const adults = watch('totalAdults') || 0
  const children = watch('totalChildren') || 0
  const total = Number(adults) + Number(children)

  const onSubmit = async (data: AttendanceFields) => {
    try {
      await recordAttendance({
        eventId: event.id,
        date: event.startDate,
        totalAdults: data.totalAdults,
        totalChildren: data.totalChildren,
      })
      toast.success(`Attendance recorded: ${total} people`)
      setTimeout(onClose, 1200)
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed to record')
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 backdrop z-50 flex items-center justify-center p-4"
        onClick={e => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          {isSuccess ? (
            <div className="py-10 flex flex-col items-center text-center px-6">
              <CheckCircle2 size={48} className="text-[var(--success)] mb-3" />
              <p className="font-bold text-slate-900">Attendance Recorded!</p>
              <p className="text-xs text-slate-500 mt-1">{total} people recorded for this event.</p>
            </div>
          ) : (
            <>
              <div className="px-5 py-4 border-b border-[var(--border-subtle)]">
                <h2 className="text-sm font-bold text-slate-900 tracking-tight">Record Attendance</h2>
                <p className="text-xs text-slate-500 mt-0.5">{event.title}</p>
              </div>
              <div className="px-5 py-5 space-y-4">
                <Input {...register('totalAdults')} type="number" label="Adults" min={0} error={errors.totalAdults?.message} />
                <Input {...register('totalChildren')} type="number" label="Children" min={0} error={errors.totalChildren?.message} />
                {total > 0 && (
                  <div className="text-center p-3 bg-[var(--primary-muted)] rounded-xl">
                    <p className="text-2xl font-bold text-[var(--primary)]">{total}</p>
                    <p className="text-xs text-[var(--primary)] opacity-80">Total attendees</p>
                  </div>
                )}
              </div>
              <div className="flex gap-3 px-5 py-4 border-t border-[var(--border-subtle)] bg-[var(--surface-2)]">
                <Button variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
                <Button onClick={handleSubmit(onSubmit)} loading={isPending} className="flex-1">Record</Button>
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
