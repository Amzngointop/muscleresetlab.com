'use client'
import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'

const messages = [
  { text: 'Best Massage Guns of 2026', href: '/best/massage-guns' },
  { text: 'Top Foam Rollers for Recovery', href: '/best/foam-rollers' },
  { text: 'Best Leg Massagers Reviewed', href: '/best/leg-massagers' },
  { text: 'Cold Therapy Ice Packs Guide', href: '/best/ice-packs-cold-therapy' },
]

export default function TopBar() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)
  const [direction, setDirection] = useState<'left' | 'right'>('left')

  const goTo = useCallback((next: number) => {
    if (animating) return
    setDirection(next > current || (current === messages.length - 1 && next === 0) ? 'left' : 'right')
    setAnimating(true)
    setTimeout(() => {
      setCurrent(next)
      setAnimating(false)
    }, 300)
  }, [animating, current])

  useEffect(() => {
    const id = setInterval(() => {
      goTo((current + 1) % messages.length)
    }, 5000)
    return () => clearInterval(id)
  }, [current, goTo])

  const prev = () => goTo((current - 1 + messages.length) % messages.length)
  const next = () => goTo((current + 1) % messages.length)

  return (
    <div style={{
      background: '#e8192c',
      height: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <button
        onClick={prev}
        aria-label="Previous"
        style={{
          position: 'absolute', left: '16px',
          background: 'none', border: 'none',
          color: '#ffffff', fontSize: '16px',
          cursor: 'pointer', padding: '4px 8px',
          zIndex: 2,
        }}
      >‹</button>

      <div style={{ overflow: 'hidden', flex: 1, display: 'flex', justifyContent: 'center' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '16px',
          transform: animating ? `translateX(${direction === 'left' ? '-100%' : '100%'})` : 'translateX(0)',
          transition: animating ? 'transform 300ms ease-in' : 'transform 300ms ease-out',
        }}>
          <span style={{
            fontSize: '14px', fontWeight: '600', color: '#ffffff',
            whiteSpace: 'nowrap',
          }}>
            {messages[current].text}
          </span>
          <Link
            href={messages[current].href}
            style={{
              background: '#ffffff', color: '#111827',
              borderRadius: '4px', fontSize: '13px',
              fontWeight: '600', padding: '4px 12px',
              whiteSpace: 'nowrap',
            }}
          >
            Check It Out
          </Link>
        </div>
      </div>

      <button
        onClick={next}
        aria-label="Next"
        style={{
          position: 'absolute', right: '16px',
          background: 'none', border: 'none',
          color: '#ffffff', fontSize: '16px',
          cursor: 'pointer', padding: '4px 8px',
          zIndex: 2,
        }}
      >›</button>
    </div>
  )
}
