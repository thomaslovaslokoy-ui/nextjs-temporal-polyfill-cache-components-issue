import { Suspense } from 'react'

async function FromIsoContent() {
  'use cache'
  return <>2026-01-01T12:34:56Z</>
}

export default function Home() {
  return (
    <Suspense fallback={<>Loading...</>}>
      <FromIsoContent />
    </Suspense>
  )
}
