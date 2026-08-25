import { PageWrapper } from '@/components/layout/AppShell'
import { ComingSoonState } from '@/components/ui/States'

export function AnnouncementsPage() {
  return (
    <PageWrapper>
      <ComingSoonState
        feature="Announcements"
        description="Broadcast messages, service updates, and ministry communications to your congregation directly from Sanctuary360."
        eta="Coming in the next release"
      />
    </PageWrapper>
  )
}
