'use client'

import { useEffect, useState } from 'react'
import { ENV } from 'varlock/env'

type ProbeResult = {
  envValue: string | null
  processValue: string | null
  same: boolean
}

export function ClientProbe() {
  const [result, setResult] = useState<ProbeResult | null>(null)

  useEffect(() => {
    setResult({
      envValue: ENV.NEXT_PUBLIC_TEST_VALUE ?? null,
      processValue: process.env.NEXT_PUBLIC_TEST_VALUE ?? null,
      same: ENV.NEXT_PUBLIC_TEST_VALUE === process.env.NEXT_PUBLIC_TEST_VALUE
    })
  }, [])

  return (
    <pre id="client-probe">{result ? JSON.stringify(result, null, 2) : 'loading-client-probe'}</pre>
  )
}
