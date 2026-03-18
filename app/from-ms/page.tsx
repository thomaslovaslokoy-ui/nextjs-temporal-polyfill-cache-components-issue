import { Suspense } from 'react'

async function FromMsContent() {
  'use cache'
  return <>1767270896000</>
}

export default function Home() {
  return (
    <Suspense fallback={<>Loading...</>}>
      <FromMsContent />
    </Suspense>
  )
}
