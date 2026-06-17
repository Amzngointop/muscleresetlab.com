import type { Metadata } from 'next'
import TopBar from '@/components/TopBar'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'MuscleResetLab privacy policy — how we handle data and protect your privacy.',
  alternates: { canonical: 'https://muscleresetlab.com/privacy' },
}

export default function PrivacyPage() {
  return (
    <>
      <TopBar />
      <Header />
      <main style={{ background: '#ffffff', minHeight: '60vh' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto', padding: '60px 24px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#111827', margin: '0 0 16px' }}>
            Privacy Policy
          </h1>
          <p style={{ fontSize: '14px', color: '#9ca3af', marginBottom: '40px' }}>Last updated: January 2026</p>

          {[
            {
              title: 'Information We Collect',
              body: 'MuscleResetLab does not collect personal information unless you voluntarily provide it through our contact form. Contact form submissions include your name, email address, and message content, which we use only to respond to your inquiry. We do not store this information in a database.'
            },
            {
              title: 'Cookies and Analytics',
              body: 'We may use standard web analytics tools that collect anonymized usage data such as page views, referral sources, and general geographic location (country/region level). This data is aggregated and does not identify individual users. You can disable cookies in your browser settings.'
            },
            {
              title: 'Third-Party Links',
              body: 'Our site contains links to Amazon and other third-party websites. These websites have their own privacy policies. When you click through to Amazon or another retailer, their privacy practices govern. We recommend reviewing the privacy policies of any site you visit.'
            },
            {
              title: 'Amazon Associates',
              body: 'As an Amazon Associate, we participate in the Amazon Associates Program. Amazon may place cookies on your device when you follow our affiliate links. Amazon\'s privacy policy governs any data collected through those interactions. See Amazon\'s privacy notice at amazon.com/privacy.'
            },
            {
              title: 'Data Security',
              body: 'We implement reasonable security measures appropriate for the low-risk nature of the data we handle. We do not store payment information or sensitive personal data.'
            },
            {
              title: 'Children\'s Privacy',
              body: 'MuscleResetLab is not directed to children under 13. We do not knowingly collect information from children under 13. If you believe we have inadvertently collected such information, please contact us.'
            },
            {
              title: 'Changes to This Policy',
              body: 'We may update this privacy policy from time to time. Material changes will be reflected in the "last updated" date above. Continued use of the site following policy updates constitutes acceptance of the updated terms.'
            },
            {
              title: 'Contact',
              body: 'Privacy questions or requests: contact@musclereset.com'
            },
          ].map(({ title, body }) => (
            <section key={title} style={{ marginBottom: '36px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#111827', marginBottom: '12px' }}>
                {title}
              </h2>
              <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: '1.8', margin: 0 }}>
                {body}
              </p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
