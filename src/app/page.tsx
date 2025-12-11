// src/app/page.tsx
import { Suspense } from 'react'
import HomeClient from './HomeClient'

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <section className="py-10">
          <div className="max-w-[1100px] mx-auto px-4">
            <p className="text-gray-500">불러오는 중...</p>
          </div>
        </section>
      }
    >
      <HomeClient />
    </Suspense>
  )
}
