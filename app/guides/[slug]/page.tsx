import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import TopBar from '@/components/TopBar'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import GuidesSidebar from '@/components/GuidesSidebar'
import { guides, getGuideBySlug } from '@/data/guides'
import { getCategoryBySlug } from '@/data/categories'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return guides.map(g => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuideBySlug(slug)
  if (!guide) return {}
  return {
    title: guide.title,
    description: guide.excerpt,
    openGraph: {
      title: guide.title,
      description: guide.excerpt,
      images: [guide.coverImage],
      url: `https://muscleresetlab.com/guides/${slug}`,
    },
    alternates: { canonical: `https://muscleresetlab.com/guides/${slug}` },
  }
}

function renderBody(body: string) {
  const blocks = body.split('\n\n')
  return blocks.map((block, i) => {
    if (block.startsWith('## ')) {
      return <h2 key={i} style={{ fontSize: '24px', fontWeight: '700', color: '#111827', margin: '40px 0 16px' }}>{block.replace('## ', '')}</h2>
    }
    if (block.startsWith('### ')) {
      return <h3 key={i} style={{ fontSize: '19px', fontWeight: '700', color: '#111827', margin: '28px 0 12px' }}>{block.replace('### ', '')}</h3>
    }
    if (block.startsWith('> ')) {
      const text = block.replace('> ', '')
      return (
        <div key={i} style={{
          background: '#fff5f5',
          borderLeft: '3px solid #e83a3a',
          borderRadius: '4px',
          padding: '14px 18px',
          margin: '24px 0',
          fontSize: '15px', color: '#374151', lineHeight: '1.6',
        }}>
          {text}
        </div>
      )
    }
    return <p key={i} style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.8', margin: '0 0 16px' }}>{block}</p>
  })
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params
  const guide = getGuideBySlug(slug)
  if (!guide) notFound()

  const headings = guide.body
    .split('\n\n')
    .filter(b => b.startsWith('## '))
    .map(b => b.replace('## ', ''))

  return (
    <>
      <TopBar />
      <Header />
      <main style={{ background: '#ffffff' }}>
        <div style={{
          maxWidth: '1280px', margin: '0 auto',
          padding: '40px 24px',
          display: 'flex', gap: '40px', alignItems: 'flex-start',
        }}>
          {/* Left — In This Guide */}
          <aside className="sidebar-desktop" style={{
            width: '200px', flexShrink: 0,
            position: 'sticky', top: '80px',
            alignSelf: 'flex-start',
          }}>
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
                In This Guide
              </p>
              {headings.map((h, i) => (
                <a
                  key={i}
                  href={`#section-${i}`}
                  className="sidebar-link"
                >{h}</a>
              ))}
            </div>
          </aside>

          {/* Center */}
          <article style={{ flex: 1, minWidth: 0, maxWidth: '740px' }}>
            {/* Breadcrumb */}
            <nav style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '20px' }}>
              <Link href="/" style={{ color: '#9ca3af' }}>Home</Link>
              <span style={{ margin: '0 8px' }}>›</span>
              <Link href="/guides" style={{ color: '#9ca3af' }}>Guides</Link>
              <span style={{ margin: '0 8px' }}>›</span>
              <span style={{ color: '#374151' }}>{guide.title}</span>
            </nav>

            <span style={{
              fontSize: '12px', fontWeight: '700',
              textTransform: 'uppercase', letterSpacing: '0.08em',
              color: '#e83a3a', display: 'block', marginBottom: '12px',
            }}>
              {guide.category}
            </span>

            <h1 style={{
              fontSize: '32px', fontWeight: '700', color: '#111827',
              margin: '0 0 14px', lineHeight: '1.25',
            }}>
              {guide.title}
            </h1>

            <p style={{ fontSize: '14px', color: '#9ca3af', marginBottom: '24px' }}>
              June 2026 · {guide.readTime} min read
            </p>

            {/* Affiliate disclosure — top */}
            <div style={{
              background: '#f8f9fb',
              border: '1px solid #e5e8ef',
              borderLeft: '3px solid #e83a3a',
              borderRadius: '4px',
              padding: '12px 16px',
              fontSize: '13px', color: '#6b7280',
              marginBottom: '32px',
            }}>
              This page contains affiliate links. We may earn a commission if you purchase through our links, at no extra cost to you.
            </div>

            {/* Hero Image */}
            <img
              src={guide.coverImage}
              alt={guide.title}
              style={{ width: '100%', height: '420px', objectFit: 'cover', display: 'block', borderRadius: '8px', marginBottom: '40px' }}
            />

            {/* Body */}
            <div>{renderBody(guide.body)}</div>

            {/* Outbound Links */}
            <section style={{ marginTop: '40px', marginBottom: '40px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#111827', marginBottom: '12px' }}>
                Research Sources
              </h3>
              <ul style={{ paddingLeft: '20px', margin: 0 }}>
                <li style={{ marginBottom: '8px' }}>
                  <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4299735/" target="_blank" rel="noopener noreferrer" style={{ color: '#e83a3a', fontSize: '14px' }}>
                    National Institutes of Health — Myofascial Release Research
                  </a>
                </li>
                <li style={{ marginBottom: '8px' }}>
                  <a href="https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/stretching/art-20047931" target="_blank" rel="noopener noreferrer" style={{ color: '#e83a3a', fontSize: '14px' }}>
                    Mayo Clinic — Stretching and Flexibility
                  </a>
                </li>
                <li style={{ marginBottom: '8px' }}>
                  <a href="https://www.acefitness.org/resources/pros/expert-articles/5598/the-benefits-of-self-myofascial-release/" target="_blank" rel="noopener noreferrer" style={{ color: '#e83a3a', fontSize: '14px' }}>
                    ACE Fitness — Benefits of Self-Myofascial Release
                  </a>
                </li>
              </ul>
            </section>

            {/* Affiliate disclosure — bottom */}
            <div style={{
              background: '#f8f9fb',
              border: '1px solid #e5e8ef',
              borderLeft: '3px solid #e83a3a',
              borderRadius: '4px',
              padding: '12px 16px',
              fontSize: '13px', color: '#6b7280',
              marginBottom: '40px',
            }}>
              This page contains affiliate links. We may earn a commission if you purchase through our links, at no extra cost to you.
            </div>

            {/* Related Reviews */}
            <section>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>
                Related Reviews
              </h3>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {guide.relatedSlugs.map(rs => {
                  const rc = getCategoryBySlug(rs)
                  if (!rc) return null
                  return (
                    <Link key={rs} href={`/best/${rs}`} style={{
                      background: '#f8f9fb', border: '1px solid #e5e8ef',
                      borderRadius: '4px', padding: '8px 16px',
                      fontSize: '14px', fontWeight: '500', color: '#374151',
                    }}>
                      {rc.name} →
                    </Link>
                  )
                })}
              </div>
            </section>
          </article>

          {/* Right Sidebar */}
          <GuidesSidebar currentSlug={slug} />
        </div>
      </main>
      <Footer />
    </>
  )
}
