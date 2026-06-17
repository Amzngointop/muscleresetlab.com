import type { Metadata } from 'next'
import TopBar from '@/components/TopBar'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'About MuscleResetLab',
  description: 'Learn how MuscleResetLab researches and selects the best fitness recovery tools for athletes, gym-goers, and remote workers.',
  alternates: { canonical: 'https://muscleresetlab.com/about' },
}

export default function AboutPage() {
  return (
    <>
      <TopBar />
      <Header />
      <main style={{ background: '#ffffff', minHeight: '60vh' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto', padding: '60px 24px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#111827', margin: '0 0 32px' }}>
            About MuscleResetLab
          </h1>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>
              Our Mission
            </h2>
            <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.8', margin: '0 0 16px' }}>
              MuscleResetLab exists to cut through the noise in the fitness recovery market. The number of massage guns, foam rollers, compression devices, and recovery tools available today is staggering — and most product information online is either superficial, promotional, or copied from manufacturer listings.
            </p>
            <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.8', margin: 0 }}>
              We build comprehensive, editorially honest roundups that help athletes, gym-goers, and desk workers find the right recovery tools for their specific needs — without the pressure of affiliate-driven recommendations or vague five-star ratings that don&apos;t explain what actually matters.
            </p>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>
              How We Research
            </h2>
            <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.8', margin: '0 0 16px' }}>
              Our research process combines three primary inputs: category-specific technical specifications, aggregated user feedback across verified buyers, and evidence from sports science and physical therapy literature. We don&apos;t rely on manufacturer claims or press materials.
            </p>
            <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.8', margin: '0 0 16px' }}>
              For each category, we identify the variables that most meaningfully determine product effectiveness — amplitude and stall force for massage guns, density and texture for foam rollers, flexibility when frozen for ice packs — and evaluate products against those specifications. We cross-reference with sales volume data and rating distribution to surface products that earn consistent satisfaction across diverse user types.
            </p>
            <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.8', margin: 0 }}>
              Our buying guides are grounded in peer-reviewed sports science, physical therapy consensus, and clinical recommendations. We link to primary research sources throughout our content so readers can verify claims independently.
            </p>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>
              Our Standards
            </h2>
            <ul style={{ paddingLeft: '20px', margin: 0 }}>
              {[
                'We never fabricate or embellish product specifications.',
                'We never include a product solely because of high affiliate commission rates.',
                'We disclose affiliate relationships clearly on every page containing product links.',
                'We update rankings when products are discontinued or significantly outperformed by new entrants.',
                'We do not accept payment for placement, rankings, or editorial content.',
                'Our editorial content is independent of commercial considerations.',
              ].map((s, i) => (
                <li key={i} style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.7', marginBottom: '10px' }}>
                  {s}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>
              Contact
            </h2>
            <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.8' }}>
              Questions, corrections, or partnership inquiries: <a href="mailto:contact@musclereset.com" style={{ color: '#e83a3a' }}>contact@musclereset.com</a>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
