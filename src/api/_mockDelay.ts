import { sleep } from '@/lib/utils'

// Simulate network latency (300-600ms) + 5% random failure rate
export async function mockDelay(forceError = false): Promise<void> {
  const ms = 300 + Math.random() * 300
  await sleep(ms)
  if (forceError || Math.random() < 0.05) {
    throw new Error('Network request failed. Please try again.')
  }
}

// Always-succeed delay (for critical paths like login)
export async function mockDelaySuccess(): Promise<void> {
  const ms = 300 + Math.random() * 200
  await sleep(ms)
}
