import { PageWrapper } from '@/components/layout/AppShell'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { exportToCsv } from '@/lib/utils'
import { Download, Users, Calendar, DollarSign } from 'lucide-react'
import { MOCK_MEMBERS } from '@/data/members'
import { MOCK_EVENTS, MOCK_ATTENDANCE } from '@/data/events'
import { MOCK_TRANSACTIONS } from '@/data/finance'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

export function ReportsPage() {
  const handleExportMembers = () => {
    const data = MOCK_MEMBERS.map(m => ({
      'ID': m.id,
      'Membership ID': m.membershipId,
      'First Name': m.firstName,
      'Last Name': m.lastName,
      'Gender': m.gender,
      'Phone': m.phone,
      'Email': m.email,
      'Journey Stage': m.journeyStage,
      'Date Joined': m.dateJoined,
      'Is Active': m.isActive ? 'Yes' : 'No',
    }))
    exportToCsv(data, `sanctuary360-members-export-${new Date().toISOString().slice(0, 10)}.csv`)
    toast.success('Members report exported successfully')
  }

  const handleExportAttendance = () => {
    const data = MOCK_ATTENDANCE.map(a => ({
      'Record ID': a.id,
      'Event ID': a.eventId,
      'Date': a.date,
      'Total Adults': a.totalAdults,
      'Total Children': a.totalChildren,
      'Total Count': a.totalCount,
    }))
    exportToCsv(data, `sanctuary360-attendance-export-${new Date().toISOString().slice(0, 10)}.csv`)
    toast.success('Attendance report exported successfully')
  }

  const handleExportFinance = () => {
    const data = MOCK_TRANSACTIONS.map(t => ({
      'Transaction ID': t.id,
      'Type': t.type,
      'Category': t.category,
      'Amount (Naira)': (t.amount / 100).toFixed(2),
      'Date': t.date,
      'Description': t.description ?? '',
    }))
    exportToCsv(data, `sanctuary360-finance-export-${new Date().toISOString().slice(0, 10)}.csv`)
    toast.success('Financial report exported successfully')
  }

  return (
    <PageWrapper>
      <div className="space-y-6">
        <PageHeader
          title="Reports & Export Hub"
          subtitle="Generate and download raw CSV reports across all ministry operational domains"
        />

        {/* Available reports grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-white rounded-2xl border border-[var(--border)] p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[var(--primary-muted)] text-[var(--primary)] flex items-center justify-center mb-4">
                <Users size={20} />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1 tracking-tight">Member Registry Report</h3>
              <p className="text-xs text-slate-500 mb-4 leading-relaxed font-medium">
                Full list of registered members, visitors, and workers including contact details, journey stages, and active status.
              </p>
              <div className="text-xs text-slate-400 mb-6 font-medium">
                Total records: <strong className="text-slate-700">{MOCK_MEMBERS.length}</strong>
              </div>
            </div>
            <Button onClick={handleExportMembers} variant="outline" icon={<Download size={15} />} fullWidth>
              Export Members CSV
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl border border-[var(--border)] p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] flex items-center justify-center mb-4">
                <Calendar size={20} />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1 tracking-tight">Attendance Summary Report</h3>
              <p className="text-xs text-slate-500 mb-4 leading-relaxed font-medium">
                Detailed breakdown of service headcounts, adult vs children attendance, and historical event data.
              </p>
              <div className="text-xs text-slate-400 mb-6 font-medium">
                Total events tracked: <strong className="text-slate-700">{MOCK_EVENTS.length}</strong>
              </div>
            </div>
            <Button onClick={handleExportAttendance} variant="outline" icon={<Download size={15} />} fullWidth>
              Export Attendance CSV
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl border border-[var(--border)] p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[var(--success-muted)] text-[var(--success)] flex items-center justify-center mb-4">
                <DollarSign size={20} />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1 tracking-tight">Financial Statement Report</h3>
              <p className="text-xs text-slate-500 mb-4 leading-relaxed font-medium">
                Complete audit trail of all recorded income (tithes, offerings) and expense transactions.
              </p>
              <div className="text-xs text-slate-400 mb-6 font-medium">
                Total transactions: <strong className="text-slate-700">{MOCK_TRANSACTIONS.length}</strong>
              </div>
            </div>
            <Button onClick={handleExportFinance} variant="outline" icon={<Download size={15} />} fullWidth>
              Export Finance CSV
            </Button>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  )
}
