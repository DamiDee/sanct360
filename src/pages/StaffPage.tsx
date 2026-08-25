import { PageWrapper } from '@/components/layout/AppShell'
import { ComingSoonState } from '@/components/ui/States'

export function StaffPage() {
  return (
    <PageWrapper>
      <ComingSoonState
        feature="Staff Management"
        description="Manage your ministry team, assign responsibilities, track working hours, and generate staff reports."
        eta="Coming in the next release"
      />
    </PageWrapper>
  )
}
