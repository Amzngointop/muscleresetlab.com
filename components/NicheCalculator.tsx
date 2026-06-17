'use client'
import { useState } from 'react'
import Link from 'next/link'
import { categories } from '@/data/categories'

type BodyZone = 'back-spine' | 'legs-feet' | 'neck-shoulders' | 'arms-joints' | 'full-body'
type Intensity = 'light' | 'moderate' | 'intense'

const matrix: Record<BodyZone, Record<Intensity, string[]>> = {
  'back-spine': {
    light: ['heating-pads', 'epsom-salt-soaks', 'posture-correctors'],
    moderate: ['foam-rollers', 'heating-pads', 'posture-correctors'],
    intense: ['massage-guns', 'foam-rollers', 'ice-packs-cold-therapy'],
  },
  'legs-feet': {
    light: ['epsom-salt-soaks', 'leg-massagers', 'stretching-mobility'],
    moderate: ['foam-rollers', 'leg-massagers', 'massage-balls'],
    intense: ['massage-guns', 'ice-packs-cold-therapy', 'leg-massagers'],
  },
  'neck-shoulders': {
    light: ['neck-shoulder-massagers', 'heating-pads', 'posture-correctors'],
    moderate: ['neck-shoulder-massagers', 'massage-balls', 'posture-correctors'],
    intense: ['massage-guns', 'neck-shoulder-massagers', 'ice-packs-cold-therapy'],
  },
  'arms-joints': {
    light: ['heating-pads', 'ice-packs-cold-therapy', 'stretching-mobility'],
    moderate: ['massage-balls', 'ice-packs-cold-therapy', 'stretching-mobility'],
    intense: ['massage-guns', 'ice-packs-cold-therapy', 'massage-balls'],
  },
  'full-body': {
    light: ['epsom-salt-soaks', 'foam-rollers', 'stretching-mobility'],
    moderate: ['massage-guns', 'foam-rollers', 'epsom-salt-soaks'],
    intense: ['massage-guns', 'foam-rollers', 'ice-packs-cold-therapy'],
  },
}

const whyMap: Record<string, string> = {
  'massage-guns': 'Percussion therapy reaches deep into muscle tissue for rapid relief.',
  'foam-rollers': 'Myofascial release over large muscle groups reduces tension and improves mobility.',
  'massage-balls': 'Pinpoint trigger point compression where broader tools cannot reach.',
  'leg-massagers': 'Targeted shiatsu and compression for foot and leg recovery.',
  'epsom-salt-soaks': 'Magnesium soaks relax muscles and reduce whole-body inflammation.',
  'neck-shoulder-massagers': 'Electric kneading with heat directly addresses cervical and upper trapezius tension.',
  'stretching-mobility': 'Controlled flexibility tools lengthen tight tissue and restore joint range of motion.',
  'ice-packs-cold-therapy': 'Cold reduces acute inflammation and provides effective pain relief.',
  'heating-pads': 'Dry and moist heat relax chronic muscle tightness and joint stiffness.',
  'posture-correctors': 'Structural support and proprioceptive training correct alignment at the source.',
}

export default function NicheCalculator() {
  const [zone, setZone] = useState<BodyZone | ''>('')
  const [intensity, setIntensity] = useState<Intensity | ''>('')
  const [results, setResults] = useState<string[] | null>(null)
  const [visible, setVisible] = useState(false)

  const handleFind = () => {
    if (!zone || !intensity) return
    const slugs = matrix[zone][intensity]
    setResults(slugs)
    setVisible(false)
    setTimeout(() => setVisible(true), 50)
  }

  return (
    <div>
      <div style={{
        display: 'flex', flexWrap: 'wrap',
        gap: '16px', alignItems: 'flex-end',
        justifyContent: 'center', marginBottom: '32px',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '12px', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Body Zone
          </label>
          <select
            value={zone}
            onChange={e => setZone(e.target.value as BodyZone)}
            style={{
              background: '#1a2035', color: '#ffffff',
              border: '1px solid #2a2d3a', borderRadius: '4px',
              padding: '10px 16px', fontSize: '15px',
              minWidth: '200px', cursor: 'pointer',
            }}
          >
            <option value="">Select area...</option>
            <option value="back-spine">Back &amp; Spine</option>
            <option value="legs-feet">Legs &amp; Feet</option>
            <option value="neck-shoulders">Neck &amp; Shoulders</option>
            <option value="arms-joints">Arms &amp; Joints</option>
            <option value="full-body">Full Body</option>
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '12px', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Pain Intensity
          </label>
          <select
            value={intensity}
            onChange={e => setIntensity(e.target.value as Intensity)}
            style={{
              background: '#1a2035', color: '#ffffff',
              border: '1px solid #2a2d3a', borderRadius: '4px',
              padding: '10px 16px', fontSize: '15px',
              minWidth: '180px', cursor: 'pointer',
            }}
          >
            <option value="">Select intensity...</option>
            <option value="light">Light</option>
            <option value="moderate">Moderate</option>
            <option value="intense">Intense</option>
          </select>
        </div>

        <button
          onClick={handleFind}
          disabled={!zone || !intensity}
          style={{
            background: '#e83a3a', color: '#ffffff',
            fontSize: '14px', fontWeight: '700',
            textTransform: 'uppercase', letterSpacing: '0.05em',
            padding: '12px 24px', borderRadius: '4px', border: 'none',
            cursor: zone && intensity ? 'pointer' : 'not-allowed',
            opacity: zone && intensity ? 1 : 0.5,
            transition: 'background 150ms',
          }}
          onMouseEnter={e => { if (zone && intensity) e.currentTarget.style.background = '#c62828' }}
          onMouseLeave={e => { e.currentTarget.style.background = '#e83a3a' }}
        >
          Find My Tools
        </button>
      </div>

      {results && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 600ms ease-out, transform 600ms ease-out',
        }}>
          {results.map(slug => {
            const cat = categories.find(c => c.slug === slug)
            if (!cat) return null
            return (
              <div key={slug} style={{
                background: '#1a2035',
                border: '1px solid #2a2d3a',
                borderRadius: '8px',
                padding: '24px',
                textAlign: 'center',
              }}>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#ffffff', margin: '0 0 8px' }}>
                  {cat.name}
                </h3>
                <p style={{ fontSize: '14px', color: '#9ca3af', margin: '0 0 16px', lineHeight: '1.5' }}>
                  {whyMap[slug]}
                </p>
                <Link
                  href={`/best/${slug}`}
                  style={{
                    display: 'inline-block',
                    background: '#e83a3a', color: '#ffffff',
                    fontSize: '13px', fontWeight: '700',
                    textTransform: 'uppercase', letterSpacing: '0.04em',
                    padding: '8px 20px', borderRadius: '4px',
                  }}
                >
                  See Reviews →
                </Link>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
