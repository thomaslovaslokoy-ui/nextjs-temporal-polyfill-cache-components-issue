import { Suspense } from 'react'

async function ToTemporalContent() {
  'use cache'
  return <>2026-01-01T12:34:56Z</>
}

export default function Home() {
  return (
    <Suspense fallback={<>Loading...</>}>
      <ToTemporalContent />
    </Suspense>
  )
}
