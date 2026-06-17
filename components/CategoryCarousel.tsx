'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { articles } from '@/data/articles'
import { products } from '@/data/products'

export function CategoryCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  // Build map: category slug → imageUrl of rank:1 product
  const categoryImageMap: Record<string, string> = {}
  products.forEach((p) => {
    if (p.rank === 1) {
      categoryImageMap[p.category] = p.imageUrl
    }
  })

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setStartX(e.pageX - (scrollRef.current?.offsetLeft || 0))
    setScrollLeft(scrollRef.current?.scrollLeft || 0)
  }
  const onMouseLeave = () => setIsDragging(false)
  const onMouseUp = () => setIsDragging(false)
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return
    e.preventDefault()
    const x = e.pageX - scrollRef.current.offsetLeft
    const walk = (x - startX) * 1.5
    scrollRef.current.scrollLeft = scrollLeft - walk
  }

  return (
    <section id="explore-by-category" className="py-14 border-t border-dashed border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-1">
          Explore by Category
        </p>
        <p className="text-sm text-gray-400 dark:text-gray-500 mb-6">
          Drag to view more →
        </p>
        <div
          ref={scrollRef}
          onMouseDown={onMouseDown}
          onMouseLeave={onMouseLeave}
          onMouseUp={onMouseUp}
          onMouseMove={onMouseMove}
          className="flex gap-4 overflow-x-auto pb-4 cursor-grab active:cursor-grabbing select-none"
          style={{ scrollbarWidth: 'thin', scrollbarColor: '#e83a3a #f0f0f0' }}
        >
          {articles.map((article) => {
            const imgSrc = categoryImageMap[article.slug] || ''
            return (
              <Link
                key={article.slug}
                href={`/best/${article.slug}`}
                className="flex-shrink-0 w-52 group block"
                draggable={false}
                onClick={(e) => isDragging && e.preventDefault()}
              >
                <div className="border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden hover:border-[#e83a3a] transition-colors bg-white dark:bg-gray-900">
                  <div className="h-36 overflow-hidden bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
                    <img
                      src={imgSrc}
                      alt={article.title}
                      className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                      draggable={false}
                    />
                  </div>
                  <div className="p-4 border-t border-gray-100 dark:border-gray-800">
                    <div className="text-sm font-semibold text-gray-900 dark:text-gray-100 group-hover:text-[#e83a3a] leading-tight mb-1 transition-colors">
                      {article.title}
                    </div>
                    <div className="text-xs text-gray-400 dark:text-gray-500 group-hover:text-[#e83a3a] transition-colors">
                      Read Guide →
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
