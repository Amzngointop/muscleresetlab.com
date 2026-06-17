import type { Metadata } from 'next'
import Link from 'next/link'
import TopBar from '@/components/TopBar'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { guides } from '@/data/guides'

export const metadata: Metadata = {
  title: 'Recovery Buying Guides (2026)',
  description: 'In-depth buying guides for fitness recovery tools. Learn how to use massage guns, foam roll correctly, choose between cold and heat therapy, and more.',
  openGraph: {
    title: 'Recovery Buying Guides (2026)',
    description: 'In-depth guides for recovery tools, techniques, and routines from MuscleResetLab.',
    url: 'https://muscleresetlab.com/guides',
  },
  alternates: { canonical: 'https://muscleresetlab.com/guides' },
}

export default function GuidesIndexPage() {
  return (
    <>
      <TopBar />
      <Header />
      <main style={{ background: '#ffffff', minHeight: '60vh' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', padding: '60px 24px' }}>
          <h1 style={{
            fontSize: '32px', fontWeight: '700', color: '#111827',
            margin: '0 0 12px',
          }}>
            Buying Guides
          </h1>
          <p style={{ fontSize: '16px', color: '#4b5563', marginBottom: '48px', lineHeight: '1.6' }}>
            Evidence-informed guides covering recovery techniques, tool selection, and training protocols for athletes and desk workers.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {guides.map(g => (
              <Link key={g.slug} href={`/guides/${g.slug}`} style={{ textDecoration: 'none' }}>
                <div className="card-hover" style={{
                  background: '#ffffff',
                  border: '1px solid #e5e8ef',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  height: '100%',
                  display: 'flex', flexDirection: 'column',
                }}>
                  <img
                    src={g.coverImage}
                    alt={g.title}
                    style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <span style={{
                      fontSize: '11px', fontWeight: '700',
                      textTransform: 'uppercase', letterSpacing: '0.06em',
                      color: '#e83a3a', marginBottom: '8px', display: 'block',
                    }}>{g.category}</span>
                    <h2 style={{
                      fontSize: '15px', fontWeight: '700', color: '#111827',
                      margin: '0 0 10px', lineHeight: '1.4',
                    }}>{g.title}</h2>
                    <p style={{
                      fontSize: '14px', color: '#4b5563', lineHeight: '1.6',
                      margin: '0 0 16px', flex: 1,
                    }}>{g.excerpt}</p>
                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#e83a3a' }}>
                      Read Guide →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
