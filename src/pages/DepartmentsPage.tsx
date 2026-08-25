import { PageWrapper } from '@/components/layout/AppShell'
import { ComingSoonState } from '@/components/ui/States'

export function DepartmentsPage() {
  return (
    <PageWrapper>
      <ComingSoonState
        feature="Departments"
        description="Manage ministry departments, assign leaders, and track team membership across your entire organization."
        eta="Coming in the next release"
      />
    </PageWrapper>
  )
}
