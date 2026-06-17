import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import TopBar from '@/components/TopBar'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ComparisonTable from '@/components/ComparisonTable'
import FAQ from '@/components/FAQ'
import ReviewsSidebar from '@/components/ReviewsSidebar'
import { categories, getCategoryBySlug } from '@/data/categories'
import { getProductsByCategory } from '@/data/products'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return categories.map(c => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const cat = getCategoryBySlug(slug)
  if (!cat) return {}
  return {
    title: cat.title,
    description: cat.metaDescription,
    openGraph: {
      title: cat.title,
      description: cat.metaDescription,
      url: `https://muscleresetlab.com/best/${slug}`,
    },
    alternates: { canonical: `https://muscleresetlab.com/best/${slug}` },
  }
}

export default async function BestPage({ params }: Props) {
  const { slug } = await params
  const cat = getCategoryBySlug(slug)
  if (!cat) notFound()

  const products = getProductsByCategory(slug)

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
          {/* Left Sidebar — Jump To */}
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
                Jump To
              </p>
              {products.map(p => (
                <a
                  key={p.id}
                  href={`#product-${p.id}`}
                  className="sidebar-link"
                >
                  #{p.rank} {p.shortName}
                </a>
              ))}
            </div>
          </aside>

          {/* Center Content */}
          <article style={{ flex: 1, minWidth: 0, maxWidth: '860px' }}>
            {/* Breadcrumb */}
            <nav style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '20px' }}>
              <Link href="/" style={{ color: '#9ca3af' }}>Home</Link>
              <span style={{ margin: '0 8px' }}>›</span>
              <Link href="/best/massage-guns" style={{ color: '#9ca3af' }}>Reviews</Link>
              <span style={{ margin: '0 8px' }}>›</span>
              <span style={{ color: '#374151' }}>{cat.name}</span>
            </nav>

            <span style={{
              fontSize: '12px', fontWeight: '700',
              textTransform: 'uppercase', letterSpacing: '0.08em',
              color: '#e83a3a', display: 'block', marginBottom: '12px',
            }}>
              {cat.name}
            </span>

            <h1 style={{
              fontSize: '32px', fontWeight: '700', color: '#111827',
              margin: '0 0 16px', lineHeight: '1.25',
            }}>
              {cat.h1}
            </h1>

            <p style={{ fontSize: '14px', color: '#9ca3af', marginBottom: '24px' }}>
              Updated 2026 · {Math.ceil(products.length * 1.5)} min read · {products.length} products reviewed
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

            {/* Intro */}
            <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.7', marginBottom: '40px' }}>
              {cat.intro}
            </p>

            {/* Comparison Table */}
            <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>
              Quick Comparison
            </h2>
            <ComparisonTable products={products} />

            {/* Product Cards — GarageGymReviews style */}
            {products.map(p => (
              <article
                key={p.id}
                id={`product-${p.id}`}
                style={{
                  marginBottom: '48px',
                  border: '1px solid #e5e8ef',
                  borderRadius: '8px',
                  overflow: 'hidden',
                }}
              >
                {/* Header bar */}
                <div style={{
                  background: '#111827',
                  color: '#ffffff',
                  padding: '12px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <span style={{ fontWeight: '700', fontSize: '14px' }}>
                    #{p.rank} — {p.badge || 'Top Pick'}
                  </span>
                  <span style={{ fontSize: '13px', color: '#9ca3af' }}>
                    Editor Score
                  </span>
                </div>

                {/* Two-column: image + content */}
                <div className="product-card-layout" style={{
                  display: 'flex',
                  background: '#ffffff',
                }}>
                  {/* Image */}
                  <div style={{
                    width: '240px',
                    flexShrink: 0,
                    background: '#f8f9fb',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '24px',
                  }}>
                    <img
                      src={p.imageUrl}
                      alt={p.name}
                      style={{ maxHeight: '200px', objectFit: 'contain', width: '100%' }}
                    />
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1, padding: '24px' }}>
                    <div style={{
                      fontSize: '11px', fontWeight: '700',
                      textTransform: 'uppercase', letterSpacing: '0.08em',
                      color: '#e83a3a', marginBottom: '6px',
                    }}>
                      #{p.rank} {p.badge}
                    </div>
                    <h3 style={{
                      fontSize: '20px', fontWeight: '700', color: '#111827',
                      margin: '0 0 10px', lineHeight: '1.3',
                    }}>
                      {p.name}
                    </h3>
                    <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.7', margin: '0 0 20px' }}>
                      {p.summary}
                    </p>

                    {/* Pros & Cons */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '16px',
                      marginBottom: '20px',
                    }}>
                      <div>
                        <div style={{
                          fontSize: '11px', fontWeight: '700',
                          textTransform: 'uppercase', letterSpacing: '0.06em',
                          color: '#e83a3a', marginBottom: '8px',
                        }}>Pros</div>
                        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                          {p.pros.map((pro, i) => (
                            <li key={i} style={{
                              fontSize: '14px', color: '#374151',
                              display: 'flex', alignItems: 'flex-start', gap: '6px',
                              marginBottom: '5px',
                            }}>
                              <span style={{ color: '#e83a3a', marginTop: '1px', flexShrink: 0 }}>✓</span>
                              {pro}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div style={{
                          fontSize: '11px', fontWeight: '700',
                          textTransform: 'uppercase', letterSpacing: '0.06em',
                          color: '#dc2626', marginBottom: '8px',
                        }}>Cons</div>
                        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                          {p.cons.map((con, i) => (
                            <li key={i} style={{
                              fontSize: '14px', color: '#374151',
                              display: 'flex', alignItems: 'flex-start', gap: '6px',
                              marginBottom: '5px',
                            }}>
                              <span style={{ color: '#ef4444', marginTop: '1px', flexShrink: 0 }}>✗</span>
                              {con}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <a
                      href={p.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="inline-block bg-[#e83a3a] text-white text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-lg shadow-[3px_3px_0px_#9B1C1C] hover:shadow-[4px_4px_0px_#9B1C1C] hover:-translate-x-px hover:-translate-y-px active:shadow-[1px_1px_0px_#9B1C1C] active:translate-x-0.5 active:translate-y-0.5 transition-all duration-75"
                    >
                      View on Amazon →
                    </a>
                  </div>
                </div>

                {/* Editorial block — full width */}
                <div style={{
                  padding: '24px 28px',
                  borderTop: '1px solid #f0f0f0',
                  background: '#fafafa',
                }}>
                  <h4 style={{
                    fontSize: '11px', fontWeight: '700',
                    textTransform: 'uppercase', letterSpacing: '0.08em',
                    color: '#9ca3af', marginBottom: '12px', marginTop: 0,
                  }}>
                    Why We Recommend It
                  </h4>
                  <p style={{ fontSize: '14px', color: '#4b5563', lineHeight: '1.75', margin: '0 0 16px' }}>
                    {p.summary}
                  </p>
                  <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
                    <div>
                      <span style={{
                        fontSize: '11px', fontWeight: '700',
                        textTransform: 'uppercase', letterSpacing: '0.06em',
                        color: '#9ca3af',
                      }}>Best For</span>
                      <p style={{ fontSize: '14px', color: '#111827', margin: '4px 0 0', fontWeight: '500' }}>
                        {p.bestFor}
                      </p>
                    </div>
                    {p.howToUse && (
                      <div style={{ flex: 1, minWidth: '220px' }}>
                        <span style={{
                          fontSize: '11px', fontWeight: '700',
                          textTransform: 'uppercase', letterSpacing: '0.06em',
                          color: '#9ca3af',
                        }}>How to Use</span>
                        <p style={{ fontSize: '14px', color: '#111827', margin: '4px 0 0', fontWeight: '500', lineHeight: '1.5' }}>
                          {p.howToUse}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}

            {/* Buying Guide */}
            <section style={{ marginBottom: '48px' }}>
              <h2 style={{ fontSize: '26px', fontWeight: '700', color: '#111827', marginBottom: '20px' }}>
                {cat.name} Buying Guide
              </h2>
              <div style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.8' }}>
                {cat.buyingGuide.split('\n\n').map((block, i) => {
                  if (block.startsWith('### ')) {
                    return <h3 key={i} style={{ fontSize: '18px', fontWeight: '700', color: '#111827', margin: '28px 0 12px' }}>{block.replace('### ', '')}</h3>
                  }
                  return <p key={i} style={{ margin: '0 0 16px' }}>{block}</p>
                })}
              </div>
            </section>

            {/* Callout Box */}
            <div style={{
              background: '#fff5f5',
              borderLeft: '3px solid #e83a3a',
              borderRadius: '4px',
              padding: '16px 20px',
              marginBottom: '40px',
            }}>
              <p style={{ margin: 0, fontSize: '15px', color: '#374151', lineHeight: '1.6' }}>
                <strong>Pro Tip:</strong> Start with the top-ranked option in this category. Most users find the rank #1 product handles 90% of their recovery needs — upgrade only if you have specific requirements addressed by the alternatives.
              </p>
            </div>

            {/* Process Diagram */}
            <section style={{ marginBottom: '48px' }}>
              <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#111827', marginBottom: '20px' }}>
                How to Choose the Right {cat.name.slice(0, -1)}
              </h2>
              <div style={{
                display: 'flex', flexWrap: 'wrap', gap: '0',
                border: '1px solid #e5e8ef', borderRadius: '8px',
                overflow: 'hidden',
              }}>
                {[
                  { step: '1', label: 'Identify primary use area', desc: 'Determine the muscle group or injury location you need to address most.' },
                  { step: '2', label: 'Match features to needs', desc: 'Reference the buying guide above to align product specs to your requirements.' },
                  { step: '3', label: 'Check frequency of use', desc: 'Daily users should invest in durability; occasional users can prioritize value.' },
                  { step: '4', label: 'Review top picks', desc: 'Start with our #1 recommendation and compare alternatives if specific features are needed.' },
                ].map((item, i) => (
                  <div key={i} style={{
                    flex: '1 1 200px',
                    padding: '20px',
                    borderRight: i < 3 ? '1px solid #e5e8ef' : 'none',
                    textAlign: 'center',
                  }}>
                    <div style={{
                      width: '36px', height: '36px',
                      background: '#e83a3a', color: '#ffffff',
                      borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '16px', fontWeight: '700',
                      margin: '0 auto 12px',
                    }}>{item.step}</div>
                    <p style={{ fontSize: '14px', fontWeight: '600', color: '#111827', margin: '0 0 6px' }}>{item.label}</p>
                    <p style={{ fontSize: '13px', color: '#6b7280', margin: 0, lineHeight: '1.5' }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Second Callout */}
            <div style={{
              background: '#fff5f5',
              borderLeft: '3px solid #e83a3a',
              borderRadius: '4px',
              padding: '16px 20px',
              marginBottom: '40px',
            }}>
              <p style={{ margin: 0, fontSize: '15px', color: '#374151', lineHeight: '1.6' }}>
                <strong>Recovery Note:</strong> Tools work best as part of a consistent routine. A quality {cat.name.toLowerCase().slice(0, -1)} used regularly provides more benefit than the most expensive option used sporadically.
              </p>
            </div>

            {/* Outbound Links */}
            <section style={{ marginBottom: '40px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#111827', marginBottom: '12px' }}>
                Further Reading
              </h3>
              <ul style={{ paddingLeft: '20px', margin: 0 }}>
                <li style={{ marginBottom: '8px' }}>
                  <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7700094/" target="_blank" rel="noopener noreferrer" style={{ color: '#e83a3a', fontSize: '14px' }}>
                    Journal of Clinical Medicine — Massage Gun Research Review
                  </a>
                </li>
                <li style={{ marginBottom: '8px' }}>
                  <a href="https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/stretching/art-20047931" target="_blank" rel="noopener noreferrer" style={{ color: '#e83a3a', fontSize: '14px' }}>
                    Mayo Clinic — Stretching: Focus on Flexibility
                  </a>
                </li>
                <li style={{ marginBottom: '8px' }}>
                  <a href="https://www.acefitness.org/resources/pros/expert-articles/5598/the-benefits-of-self-myofascial-release/" target="_blank" rel="noopener noreferrer" style={{ color: '#e83a3a', fontSize: '14px' }}>
                    ACE Fitness — Benefits of Self-Myofascial Release
                  </a>
                </li>
              </ul>
            </section>

            {/* FAQ */}
            <FAQ items={cat.faqItems} slug={slug} />

            {/* Affiliate Disclosure — bottom */}
            <div style={{
              background: '#f8f9fb',
              border: '1px solid #e5e8ef',
              borderLeft: '3px solid #e83a3a',
              borderRadius: '4px',
              padding: '12px 16px',
              fontSize: '13px', color: '#6b7280',
              marginTop: '40px',
            }}>
              This page contains affiliate links. We may earn a commission if you purchase through our links, at no extra cost to you.
            </div>

            {/* Related Articles */}
            <section style={{ marginTop: '40px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>
                Related Reviews
              </h3>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {cat.relatedSlugs.map(rs => {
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
          <ReviewsSidebar currentSlug={slug} />
        </div>
      </main>
      <Footer />
    </>
  )
}
