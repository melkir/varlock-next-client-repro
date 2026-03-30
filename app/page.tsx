import { ENV } from 'varlock/env'
import { ClientProbe } from './client-probe'

export default function Page() {
  return (
    <main style={{ fontFamily: 'monospace', padding: 24 }}>
      <h1>Varlock Next Client Repro</h1>
      <p id="server-probe">{JSON.stringify({ serverEnv: ENV.NEXT_PUBLIC_TEST_VALUE })}</p>
      <ClientProbe />
    </main>
  )
}
