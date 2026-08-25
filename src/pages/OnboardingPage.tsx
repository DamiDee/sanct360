import { useState } from 'react'
import { OnboardingLayout } from '@/components/onboarding/OnboardingLayout'
import { EmailGate } from '@/components/onboarding/EmailGate'
import { Step1OrgDetails } from '@/components/onboarding/Step1_OrgDetails'
import { Step2Roles } from '@/components/onboarding/Step2_Roles'
import { Step3Departments } from '@/components/onboarding/Step3_Departments'
import { Step4AdminAccount } from '@/components/onboarding/Step4_AdminAccount'
import { OnboardingComplete } from '@/components/onboarding/OnboardingComplete'
import { useOnboardingStore, getResumeStep } from '@/stores/onboardingStore'
import { useOrgStore } from '@/stores/orgStore'
import type { Role, OnboardingStepId } from '@/types'

type FlowStep = 'email' | 'step1' | 'step2' | 'step3' | 'step4' | 'complete'

const STEP_TO_FLOW: Record<OnboardingStepId, FlowStep> = {
  org_details: 'step1',
  roles_permissions: 'step2',
  departments: 'step3',
  admin_account: 'step4',
}

const FLOW_STEP_INDEX: Record<FlowStep, number> = {
  email: -1, step1: 0, step2: 1, step3: 2, step4: 3, complete: 4,
}

export function OnboardingPage() {
  const [flowStep, setFlowStep] = useState<FlowStep>('email')
  const [email, setEmail] = useState('')
  const [orgName, setOrgName] = useState('')
  const [adminEmail, setAdminEmail] = useState('')
  const [adminPassword, setAdminPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [brandColor, setBrandColor] = useState('#3B82F6')

  const { saveStep, setCurrentStep, markComplete, resumeDraft } = useOnboardingStore()
  const { setBranding } = useOrgStore()

  const handleEmailGate = (email: string, isResume: boolean) => {
    setEmail(email)
    if (isResume) {
      const draft = resumeDraft(email)
      const resumeStepId = getResumeStep(draft)
      setFlowStep(STEP_TO_FLOW[resumeStepId])
    } else {
      setFlowStep('step1')
    }
  }

  const handleStep1 = (data: Record<string, unknown> & { logoDataUrl?: string }) => {
    const primary = data.primaryColor as string
    setBrandColor(primary)
    setBranding({ primaryColor: primary, fontFamily: data.fontFamily as 'Inter' })
    setOrgName(data.orgName as string)
    saveStep(email, 'org_details', data)
    setCurrentStep(email, 'roles_permissions')
    setFlowStep('step2')
  }

  const handleStep2 = (roles: Role[]) => {
    saveStep(email, 'roles_permissions', { roles })
    setCurrentStep(email, 'departments')
    setFlowStep('step3')
  }

  const handleStep3 = (departments: string[]) => {
    saveStep(email, 'departments', { departments })
    setCurrentStep(email, 'admin_account')
    setFlowStep('step4')
  }

  const handleStep4 = async (data: Record<string, unknown>) => {
    setIsSubmitting(true)
    // Simulate setup API call (300ms)
    await new Promise(r => setTimeout(r, 800))
    saveStep(email, 'admin_account', data)
    markComplete(email)
    setAdminEmail(data.email as string)
    setAdminPassword(data.password as string)
    setIsSubmitting(false)
    setFlowStep('complete')
  }

  if (flowStep === 'complete') {
    return (
      <OnboardingComplete
        adminEmail={adminEmail}
        adminPassword={adminPassword}
        orgName={orgName}
      />
    )
  }

  const stepIndex = FLOW_STEP_INDEX[flowStep]
  const draft = email ? resumeDraft(email) : null

  return (
    <OnboardingLayout currentStep={stepIndex} brandColor={brandColor}>
      {flowStep === 'email' && (
        <EmailGate onContinue={handleEmailGate} />
      )}
      {flowStep === 'step1' && (
        <Step1OrgDetails
          email={email}
          defaultValues={draft?.forms.org_details?.data as Record<string, unknown> | undefined}
          onNext={handleStep1}
        />
      )}
      {flowStep === 'step2' && (
        <Step2Roles
          defaultValues={draft?.forms.roles_permissions?.data?.roles as Role[] | undefined}
          onNext={handleStep2}
          onBack={() => setFlowStep('step1')}
        />
      )}
      {flowStep === 'step3' && (
        <Step3Departments
          defaultValues={draft?.forms.departments?.data?.departments as string[] | undefined}
          onNext={handleStep3}
          onBack={() => setFlowStep('step2')}
        />
      )}
      {flowStep === 'step4' && (
        <Step4AdminAccount
          email={email}
          defaultValues={draft?.forms.admin_account?.data as Record<string, unknown> | undefined}
          onNext={handleStep4}
          onBack={() => setFlowStep('step3')}
          isSubmitting={isSubmitting}
        />
      )}
    </OnboardingLayout>
  )
}
