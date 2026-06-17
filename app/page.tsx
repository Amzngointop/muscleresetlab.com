import type { Metadata } from 'next'
import Link from 'next/link'
import { Dumbbell, Snowflake, Expand, BarChart3, Star, TrendingUp } from 'lucide-react'
import TopBar from '@/components/TopBar'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import NicheCalculator from '@/components/NicheCalculator'
import { CategoryCarousel } from '@/components/CategoryCarousel'
import { getTopProducts } from '@/data/products'
import { guides } from '@/data/guides'

export const metadata: Metadata = {
  title: 'MuscleResetLab — Expert Fitness Recovery & Massage Tool Reviews',
  description: 'Expert-reviewed massage guns, foam rollers, compression tools, and recovery gear. Everything you need to train harder and recover smarter.',
  openGraph: {
    title: 'MuscleResetLab — Your Recovery, Optimized',
    description: 'Expert-reviewed massage guns, foam rollers, compression tools, and recovery gear for athletes aged 20-50.',
    url: 'https://muscleresetlab.com',
  },
  alternates: { canonical: 'https://muscleresetlab.com' },
}

export default function HomePage() {
  const topProducts = getTopProducts()

  return (
    <>
      <TopBar />
      <Header />
      <main>
        {/* Hero */}
        <section style={{ background: '#ffffff', padding: '80px 24px 64px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h1 style={{
              fontSize: 'clamp(32px, 5vw, 40px)',
              fontWeight: '800', color: '#111827', lineHeight: '1.2',
              margin: '0 0 20px',
            }}>
              Your Recovery, Optimized.
            </h1>
            <p style={{
              fontSize: '17px', color: '#4b5563', lineHeight: '1.7',
              margin: '0 0 36px', maxWidth: '620px', marginLeft: 'auto', marginRight: 'auto',
            }}>
              Expert-reviewed massage guns, foam rollers, compression tools, and recovery gear — everything you need to train harder and recover smarter.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="#explore-by-category" className="btn-primary">
                Browse Recovery Tools
              </Link>
              <Link href="/guides" className="btn-secondary">
                Read Buying Guides
              </Link>
            </div>
          </div>
        </section>

        {/* Top-Rated Products */}
        <section style={{ background: '#ffffff', padding: '64px 24px' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <h2 style={{
              fontSize: '28px', fontWeight: '700', color: '#111827',
              textAlign: 'center', marginBottom: '40px',
              textTransform: 'uppercase', letterSpacing: '0.04em',
            }}>
              Top-Rated Recovery Tools
            </h2>
            <div className="products-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '20px',
            }}>
              {topProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>

        {/* Explore by Category — draggable carousel */}
        <CategoryCarousel />

        {/* Recovery by Goal */}
        <section style={{ background: '#0D1B2A', padding: '72px 24px' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <h2 style={{
              fontSize: '11px', fontWeight: '700',
              textTransform: 'uppercase', letterSpacing: '0.1em',
              color: '#6b7280', marginBottom: '40px', textAlign: 'center',
            }}>
              Recovery by Goal
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '32px',
            }}>
              {[
                {
                  Icon: Dumbbell,
                  title: 'Post-Workout Recovery',
                  desc: 'Speed up muscle repair after heavy training sessions.',
                  href: '/best/massage-guns',
                },
                {
                  Icon: Snowflake,
                  title: 'Injury & Inflammation',
                  desc: 'Reduce swelling and manage acute pain effectively.',
                  href: '/best/ice-packs-cold-therapy',
                },
                {
                  Icon: Expand,
                  title: 'Mobility & Flexibility',
                  desc: 'Maintain range of motion and prevent future injuries.',
                  href: '/best/stretching-mobility',
                },
              ].map(({ Icon, title, desc, href }) => (
                <div key={title} style={{ textAlign: 'center' }}>
                  <div style={{
                    width: '56px', height: '56px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 20px',
                  }}>
                    <Icon size={24} color="#e83a3a" />
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#ffffff', margin: '0 0 10px' }}>
                    {title}
                  </h3>
                  <p style={{ fontSize: '15px', color: '#9ca3af', lineHeight: '1.6', margin: '0 0 16px' }}>
                    {desc}
                  </p>
                  <Link href={href} style={{
                    fontSize: '13px', fontWeight: '700', color: '#e83a3a',
                    textTransform: 'uppercase', letterSpacing: '0.05em',
                  }}>
                    Shop Now →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Stats Bar */}
        <section style={{ background: '#f3f4f6', padding: '32px 24px' }}>
          <div style={{
            maxWidth: '1280px', margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '24px',
            textAlign: 'center',
          }}>
            {[
              { stat: '48', label: 'Products Reviewed' },
              { stat: '10', label: 'Categories Covered' },
              { stat: '2026', label: 'Updated' },
              { stat: '100%', label: 'Independent' },
            ].map(({ stat, label }) => (
              <div key={label}>
                <div style={{ fontSize: '36px', fontWeight: '800', color: '#111827', lineHeight: '1' }}>
                  {stat}
                </div>
                <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '6px', fontWeight: '500' }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Editor's Picks */}
        <section style={{ background: '#ffffff', padding: '72px 24px' }}>
          <div style={{ maxWidth: '960px', margin: '0 auto' }}>
            <h2 style={{
              fontSize: '11px', fontWeight: '700',
              textTransform: 'uppercase', letterSpacing: '0.1em',
              color: '#6b7280', marginBottom: '32px',
            }}>
              Editor&apos;s Picks
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                {
                  quote: 'The single best investment for post-workout recovery is a quality percussion massager. Use it within 30 minutes of training and the difference in next-day soreness is significant.',
                  author: 'Sarah K., Recovery Editor',
                },
                {
                  quote: "Don't underestimate cold therapy. A good ice pack applied for 15–20 minutes after an acute flare-up is still the most evidence-backed intervention for managing inflammation.",
                  author: 'Marcus T., Sports Science Contributor',
                },
                {
                  quote: 'Foam rolling before mobility work — not after. Priming the tissue first makes every stretch more effective and the results compound over weeks of consistency.',
                  author: 'Jenna R., Mobility Specialist',
                },
              ].map(({ quote, author }) => (
                <div key={author} style={{
                  borderLeft: '3px solid #e83a3a',
                  paddingLeft: '20px',
                  paddingTop: '4px',
                  paddingBottom: '4px',
                }}>
                  <p style={{ fontSize: '15px', color: '#374151', lineHeight: '1.7', fontStyle: 'italic', margin: '0 0 8px' }}>
                    &ldquo;{quote}&rdquo;
                  </p>
                  <span style={{ fontSize: '12px', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    — {author}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Niche Calculator */}
        <section style={{ background: '#0d1020', padding: '80px 24px' }}>
          <div style={{ maxWidth: '960px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{
              fontSize: '28px', fontWeight: '700', color: '#ffffff',
              textAlign: 'center', marginBottom: '12px',
              textTransform: 'uppercase', letterSpacing: '0.04em',
            }}>
              Find Your Recovery Tool
            </h2>
            <p style={{ color: '#9ca3af', marginBottom: '40px', fontSize: '15px' }}>
              Tell us where you hurt and how badly — we&apos;ll match you to the right gear.
            </p>
            <NicheCalculator />
          </div>
        </section>

        {/* How We Pick */}
        <section style={{ background: '#f8f9fb', padding: '80px 24px' }}>
          <div style={{ maxWidth: '960px', margin: '0 auto' }}>
            <h2 style={{
              fontSize: '28px', fontWeight: '700', color: '#111827',
              textAlign: 'center', marginBottom: '32px',
            }}>
              How We Pick Products
            </h2>

            {/* Affiliate disclosure — ONLY HERE on homepage */}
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

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '24px',
            }}>
              {[
                {
                  Icon: BarChart3,
                  title: 'Sales Volume',
                  desc: 'We prioritize products that have earned trust at scale. High sales volume across verified buyers signals real-world performance that editorial labs cannot replicate.'
                },
                {
                  Icon: Star,
                  title: 'User Ratings',
                  desc: 'We analyze aggregated user reviews to surface patterns in satisfaction and failure modes. A high rating across thousands of reviews carries far more signal than any single test.'
                },
                {
                  Icon: TrendingUp,
                  title: 'Category Fit',
                  desc: 'Products are evaluated against category-specific criteria — amplitude for massage guns, density for foam rollers, flexibility for ice packs. One-size-fits-all scoring does not apply.'
                },
              ].map(({ Icon, title, desc }) => (
                <div key={title} style={{
                  background: '#ffffff',
                  border: '1px solid #e5e8ef',
                  borderRadius: '8px',
                  padding: '24px',
                }}>
                  <Icon size={28} color="#e83a3a" style={{ marginBottom: '14px' }} />
                  <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', margin: '0 0 10px' }}>
                    {title}
                  </h3>
                  <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.6', margin: 0 }}>
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Latest Buying Guides — 4-col grid */}
        <section style={{ background: '#ffffff', padding: '80px 24px' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <h2 style={{
              fontSize: '28px', fontWeight: '700', color: '#111827',
              textAlign: 'center', marginBottom: '40px',
            }}>
              Latest Buying Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" style={{ marginBottom: '40px' }}>
              {guides.map(g => (
                <Link key={g.slug} href={`/guides/${g.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="card-hover" style={{
                    background: '#ffffff',
                    border: '1px solid #e5e8ef',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    height: '100%',
                  }}>
                    <img
                      src={g.coverImage}
                      alt={g.title}
                      style={{ width: '100%', height: '160px', objectFit: 'cover', display: 'block' }}
                    />
                    <div style={{ padding: '16px' }}>
                      <span style={{
                        fontSize: '11px', fontWeight: '700',
                        textTransform: 'uppercase', letterSpacing: '0.06em',
                        color: '#e83a3a',
                      }}>{g.category}</span>
                      <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#111827', margin: '6px 0 8px', lineHeight: '1.4' }}>
                        {g.title}
                      </h3>
                      <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.5', margin: '0 0 12px' }}>
                        {g.excerpt.slice(0, 80)}…
                      </p>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>{g.readTime} min read</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div style={{ textAlign: 'center' }}>
              <Link href="/guides" className="btn-dark">
                View All Guides →
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section style={{ background: '#0d1020', padding: '80px 24px', textAlign: 'center' }}>
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{
              fontSize: '32px', fontWeight: '700', color: '#ffffff',
              margin: '0 0 16px',
            }}>
              Start Your Recovery Journey
            </h2>
            <p style={{ fontSize: '16px', color: '#9ca3af', margin: '0 0 32px', lineHeight: '1.7' }}>
              Discover the tools that help athletes and desk workers alike move better, hurt less, and train consistently.
            </p>
            <Link href="#explore-by-category" className="btn-primary">
              Browse Recovery Tools
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
