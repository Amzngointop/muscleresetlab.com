'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { ChevronDown, Menu, X, Zap } from 'lucide-react'

const reviewLinks = [
  { label: 'Massage Guns', href: '/best/massage-guns' },
  { label: 'Foam Rollers', href: '/best/foam-rollers' },
  { label: 'Massage Balls', href: '/best/massage-balls' },
  { label: 'Leg Massagers', href: '/best/leg-massagers' },
  { label: 'Epsom Salt & Soaks', href: '/best/epsom-salt-soaks' },
  { label: 'Neck & Shoulder Massagers', href: '/best/neck-shoulder-massagers' },
  { label: 'Stretching & Mobility', href: '/best/stretching-mobility' },
  { label: 'Ice Packs & Cold Therapy', href: '/best/ice-packs-cold-therapy' },
  { label: 'Heating Pads', href: '/best/heating-pads' },
  { label: 'Posture Correctors', href: '/best/posture-correctors' },
]

const guideLinks = [
  { label: 'How to Use a Massage Gun', href: '/guides/how-to-use-massage-gun' },
  { label: 'Foam Rolling 101', href: '/guides/foam-rolling-101' },
  { label: 'Cold vs. Heat Therapy', href: '/guides/cold-vs-heat-therapy' },
  { label: 'Post-Workout Recovery Routine', href: '/guides/post-workout-recovery-routine' },
  { label: 'Fix Upper Back & Neck Pain', href: '/guides/fix-upper-back-neck-pain' },
  { label: 'Recovery Tools for Runners', href: '/guides/recovery-tools-for-runners' },
  { label: 'Home Workout for Beginners', href: '/guides/home-workout-routine-beginners' },
  { label: 'Track Fitness Progress', href: '/guides/track-fitness-progress-set-goals' },
]

export default function Header() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const toggleDropdown = (name: string) => {
    setOpenDropdown(prev => prev === name ? null : name)
  }

  return (
    <header ref={ref} style={{
      background: '#0d1020',
      borderBottom: '1px solid #2a2d3a',
      position: 'sticky', top: 0, zIndex: 100,
    }}>
      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        padding: '0 24px',
        display: 'flex', alignItems: 'center',
        height: '64px', gap: '40px',
      }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <polygon points="12,2 6,12 10,12 8,20 16,9 12,9 14,2" fill="#e83a3a" />
          </svg>
          <span style={{
            fontFamily: 'inherit', fontSize: '15px', fontWeight: '800',
            color: '#ffffff', letterSpacing: '0.06em', textTransform: 'uppercase',
          }}>
            MUSCLERESET LAB
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto' }}
          className="desktop-nav">
          {/* REVIEWS */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => toggleDropdown('reviews')}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '4px',
                fontSize: '14px', fontWeight: '500', color: '#ffffff',
                padding: '8px 12px',
              }}
            >
              REVIEWS
              <ChevronDown size={14} style={{
                transform: openDropdown === 'reviews' ? 'rotate(180deg)' : 'rotate(0)',
                transition: 'transform 200ms',
              }} />
            </button>
            {openDropdown === 'reviews' && (
              <div style={{
                position: 'absolute', top: '100%', left: 0,
                background: '#1a2035', border: '1px solid #2a2d3a',
                borderRadius: '6px', minWidth: '240px', zIndex: 200,
                padding: '8px 0',
              }}>
                {reviewLinks.map(l => (
                  <Link key={l.href} href={l.href}
                    onClick={() => setOpenDropdown(null)}
                    style={{
                      display: 'block', padding: '10px 16px',
                      fontSize: '14px', color: '#e2e8f0',
                      transition: 'background 150ms',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#2a3555')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >{l.label}</Link>
                ))}
              </div>
            )}
          </div>

          {/* BUYING GUIDES */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => toggleDropdown('guides')}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '4px',
                fontSize: '14px', fontWeight: '500', color: '#ffffff',
                padding: '8px 12px',
              }}
            >
              BUYING GUIDES
              <ChevronDown size={14} style={{
                transform: openDropdown === 'guides' ? 'rotate(180deg)' : 'rotate(0)',
                transition: 'transform 200ms',
              }} />
            </button>
            {openDropdown === 'guides' && (
              <div style={{
                position: 'absolute', top: '100%', left: 0,
                background: '#1a2035', border: '1px solid #2a2d3a',
                borderRadius: '6px', minWidth: '280px', zIndex: 200,
                padding: '8px 0',
              }}>
                {guideLinks.map(l => (
                  <Link key={l.href} href={l.href}
                    onClick={() => setOpenDropdown(null)}
                    style={{
                      display: 'block', padding: '10px 16px',
                      fontSize: '14px', color: '#e2e8f0',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#2a3555')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >{l.label}</Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/about" style={{ fontSize: '14px', fontWeight: '500', color: '#ffffff', padding: '8px 12px' }}>
            ABOUT
          </Link>
          <Link href="/contact" style={{ fontSize: '14px', fontWeight: '500', color: '#ffffff', padding: '8px 12px' }}>
            CONTACT
          </Link>
        </nav>

        {/* Hamburger */}
        <button
          onClick={() => setMobileOpen(v => !v)}
          aria-label="Menu"
          className="mobile-menu-btn"
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: '#ffffff', display: 'none', marginLeft: 'auto',
          }}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div style={{
          position: 'fixed', inset: 0, top: '104px',
          background: '#0d1020', zIndex: 99,
          overflowY: 'auto', padding: '24px',
        }}>
          <div>
            <button
              onClick={() => setMobileExpanded(v => v === 'reviews' ? null : 'reviews')}
              style={{
                width: '100%', background: 'none', border: 'none',
                color: '#ffffff', fontSize: '16px', fontWeight: '600',
                padding: '14px 0', display: 'flex', justifyContent: 'space-between',
                borderBottom: '1px solid #2a2d3a', cursor: 'pointer',
              }}
            >
              REVIEWS <ChevronDown size={18} style={{ transform: mobileExpanded === 'reviews' ? 'rotate(180deg)' : 'none', transition: '200ms' }} />
            </button>
            {mobileExpanded === 'reviews' && reviewLinks.map(l => (
              <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                style={{ display: 'block', padding: '12px 16px', color: '#a0aec0', fontSize: '15px', borderBottom: '1px solid #1a2035' }}>
                {l.label}
              </Link>
            ))}

            <button
              onClick={() => setMobileExpanded(v => v === 'guides' ? null : 'guides')}
              style={{
                width: '100%', background: 'none', border: 'none',
                color: '#ffffff', fontSize: '16px', fontWeight: '600',
                padding: '14px 0', display: 'flex', justifyContent: 'space-between',
                borderBottom: '1px solid #2a2d3a', cursor: 'pointer',
              }}
            >
              BUYING GUIDES <ChevronDown size={18} style={{ transform: mobileExpanded === 'guides' ? 'rotate(180deg)' : 'none', transition: '200ms' }} />
            </button>
            {mobileExpanded === 'guides' && guideLinks.map(l => (
              <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                style={{ display: 'block', padding: '12px 16px', color: '#a0aec0', fontSize: '15px', borderBottom: '1px solid #1a2035' }}>
                {l.label}
              </Link>
            ))}

            {[{ label: 'ABOUT', href: '/about' }, { label: 'CONTACT', href: '/contact' }].map(l => (
              <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                style={{ display: 'block', padding: '14px 0', color: '#ffffff', fontSize: '16px', fontWeight: '600', borderBottom: '1px solid #2a2d3a' }}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  )
}
