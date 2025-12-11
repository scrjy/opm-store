// src/app/HomeClient.tsx
'use client'

import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import ProductCard, { type Product } from '@/components/ProductCard'

export default function HomeClient() {
  const params = useSearchParams()
  const query = (params.get('q') ?? '').toLowerCase().trim()

  const [items, setItems] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const res = await fetch('/api/listings')
      const data = await res.json()
      console.log('listings from api:', data)
      setItems(data)
      setLoading(false)
    }
    load()
  }, [])

  const filtered = useMemo(() => {
    if (!query) return items
    return items.filter((p) => p.name.toLowerCase().includes(query))
  }, [items, query])

  return (
    <section className="py-10">
      <div className="max-w-[1100px] mx-auto px-4">
        {loading ? (
          <p className="text-gray-500">불러오는 중...</p>
        ) : filtered.length === 0 ? (
          <p className="text-gray-500">검색 결과가 없습니다.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {filtered.map((p) => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
