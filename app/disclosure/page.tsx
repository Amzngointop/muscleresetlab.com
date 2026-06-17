import type { Metadata } from 'next'
import TopBar from '@/components/TopBar'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Affiliate Disclosure',
  description: 'MuscleResetLab affiliate disclosure — how we earn commissions and how it affects our editorial process.',
  alternates: { canonical: 'https://muscleresetlab.com/disclosure' },
}

export default function DisclosurePage() {
  return (
    <>
      <TopBar />
      <Header />
      <main style={{ background: '#ffffff', minHeight: '60vh' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto', padding: '60px 24px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#111827', margin: '0 0 32px' }}>
            Affiliate Disclosure
          </h1>
          <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.8', marginBottom: '24px' }}>
            <strong>Last updated: January 2026</strong>
          </p>
          <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.8', marginBottom: '24px' }}>
            MuscleResetLab participates in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. When you click on a product link on our site and make a purchase on Amazon, we may earn a commission at no additional cost to you.
          </p>
          <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.8', marginBottom: '24px' }}>
            We also may participate in other affiliate programs from time to time. These relationships are disclosed on the relevant pages.
          </p>
          <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#111827', margin: '32px 0 16px' }}>
            How Affiliate Relationships Affect Our Content
          </h2>
          <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.8', marginBottom: '24px' }}>
            Our editorial rankings and recommendations are determined independently of affiliate commission rates. We evaluate products based on their specifications, user feedback, and category-specific performance criteria. We do not accept payment for placement, rankings, or editorial mentions.
          </p>
          <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.8', marginBottom: '24px' }}>
            Affiliate commissions allow us to research, write, and maintain the content on MuscleResetLab without charging readers. We believe this is the most equitable model for independent product journalism.
          </p>
          <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#111827', margin: '32px 0 16px' }}>
            FTC Compliance
          </h2>
          <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.8', marginBottom: '24px' }}>
            In accordance with the Federal Trade Commission&apos;s guidelines on endorsements and testimonials, we disclose our affiliate relationships clearly. Pages containing affiliate links include a disclosure statement at the top and bottom of the content.
          </p>
          <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#111827', margin: '32px 0 16px' }}>
            Questions
          </h2>
          <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.8' }}>
            If you have questions about our affiliate relationships or editorial practices, contact us at{' '}
            <a href="mailto:contact@musclereset.com" style={{ color: '#e83a3a' }}>contact@musclereset.com</a>.
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
