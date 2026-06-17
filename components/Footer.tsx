import Link from 'next/link'

const categories = [
  { label: 'Massage Guns', href: '/best/massage-guns' },
  { label: 'Foam Rollers', href: '/best/foam-rollers' },
  { label: 'Massage Balls', href: '/best/massage-balls' },
  { label: 'Leg Massagers', href: '/best/leg-massagers' },
  { label: 'Epsom Salt & Soaks', href: '/best/epsom-salt-soaks' },
  { label: 'Neck & Shoulder', href: '/best/neck-shoulder-massagers' },
  { label: 'Stretching & Mobility', href: '/best/stretching-mobility' },
  { label: 'Ice Packs & Cold Therapy', href: '/best/ice-packs-cold-therapy' },
  { label: 'Heating Pads', href: '/best/heating-pads' },
  { label: 'Posture Correctors', href: '/best/posture-correctors' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#0d1020', color: '#a0a8b8', padding: '48px 0 24px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '40px',
          marginBottom: '40px',
        }}>
          {/* Col 1 */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
                <polygon points="12,2 6,12 10,12 8,20 16,9 12,9 14,2" fill="#e83a3a" />
              </svg>
              <span style={{ fontSize: '14px', fontWeight: '800', color: '#ffffff', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                MUSCLERESET LAB
              </span>
            </div>
            <p style={{ fontSize: '14px', lineHeight: '1.7', color: '#6b7280', margin: 0 }}>
              Train harder. Recover smarter.
            </p>
            <p style={{ fontSize: '13px', lineHeight: '1.7', color: '#6b7280', marginTop: '12px' }}>
              Expert-reviewed fitness recovery tools for athletes, gym-goers, and anyone who wants to move better and hurt less.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 style={{ fontSize: '12px', fontWeight: '700', color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px', marginTop: 0 }}>
              Quick Links
            </h3>
            {[
              { label: 'Home', href: '/' },
              { label: 'Reviews', href: '/best/massage-guns' },
              { label: 'Buying Guides', href: '/guides' },
              { label: 'About', href: '/about' },
              { label: 'Contact', href: '/contact' },
            ].map(l => (
              <Link key={l.href} href={l.href} className="footer-link">{l.label}</Link>
            ))}
          </div>

          {/* Col 3: Categories */}
          <div>
            <h3 style={{ fontSize: '12px', fontWeight: '700', color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px', marginTop: 0 }}>
              Categories
            </h3>
            {categories.map(c => (
              <Link key={c.href} href={c.href} className="footer-link">{c.label}</Link>
            ))}
          </div>

          {/* Col 4: Legal */}
          <div>
            <h3 style={{ fontSize: '12px', fontWeight: '700', color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px', marginTop: 0 }}>
              Legal
            </h3>
            {[
              { label: 'Privacy Policy', href: '/privacy' },
              { label: 'Affiliate Disclosure', href: '/disclosure' },
              { label: 'Contact', href: '/contact' },
            ].map(l => (
              <Link key={l.href} href={l.href} className="footer-link">{l.label}</Link>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid #2a2d3a', paddingTop: '24px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', alignItems: 'center' }}>
            <p style={{ margin: 0, fontSize: '13px', color: '#6b7280' }}>
              © 2026 MuscleResetLab. All rights reserved.
            </p>
            <p style={{ margin: 0, fontSize: '12px', color: '#4b5563', maxWidth: '500px', textAlign: 'right' }}>
              MuscleResetLab is a participant in the Amazon Services LLC Associates Program. We earn commissions on qualifying purchases at no extra cost to you.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
