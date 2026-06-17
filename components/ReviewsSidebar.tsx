'use client'
import Link from 'next/link'
import { categories } from '@/data/categories'

export default function ReviewsSidebar({ currentSlug }: { currentSlug: string }) {
  const others = categories.filter(c => c.slug !== currentSlug)

  return (
    <aside style={{
      width: '280px',
      flexShrink: 0,
      position: 'sticky',
      top: '80px',
      alignSelf: 'flex-start',
    }} className="sidebar-desktop">
      <div style={{
        background: '#f8f9fb',
        border: '1px solid #e5e8ef',
        borderRadius: '8px',
        padding: '20px',
      }}>
        <p style={{
          fontSize: '12px', fontWeight: '700',
          textTransform: 'uppercase', letterSpacing: '0.08em',
          color: '#6b7280', marginBottom: '14px', marginTop: 0,
          borderBottom: '1px solid #e5e8ef', paddingBottom: '12px',
        }}>
          More Reviews
        </p>
        {others.map(c => (
          <Link
            key={c.slug}
            href={`/best/${c.slug}`}
            className="sidebar-link"
          >
            {c.name}
          </Link>
        ))}
      </div>
    </aside>
  )
}
