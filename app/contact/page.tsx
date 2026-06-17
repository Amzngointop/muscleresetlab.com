'use client'
import { useState } from 'react'
import TopBar from '@/components/TopBar'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function ContactPage() {
  const [sent, setSent] = useState(false)

  return (
    <>
      <TopBar />
      <Header />
      <main style={{ background: '#ffffff', minHeight: '60vh' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '60px 24px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#111827', margin: '0 0 12px' }}>
            Contact Us
          </h1>
          <p style={{ fontSize: '15px', color: '#4b5563', marginBottom: '40px', lineHeight: '1.6' }}>
            Questions about our reviews, corrections, or general inquiries — we read every message.
          </p>

          <div style={{ marginBottom: '32px' }}>
            <p style={{ fontSize: '14px', color: '#4b5563', margin: '0 0 6px' }}>Email us directly:</p>
            <a href="mailto:contact@musclereset.com" style={{ color: '#e83a3a', fontSize: '16px', fontWeight: '600' }}>
              contact@musclereset.com
            </a>
          </div>

          <div style={{ marginBottom: '40px' }}>
            <p style={{ fontSize: '14px', color: '#4b5563', margin: '0 0 6px' }}>Mailing address:</p>
            <address style={{ fontStyle: 'normal', fontSize: '14px', color: '#6b7280', lineHeight: '1.7' }}>
              MuscleResetLab<br />
              1247 Recovery Ave, Suite 300<br />
              Austin, TX 78701<br />
              United States
            </address>
          </div>

          {!sent ? (
            <form onSubmit={e => { e.preventDefault(); setSent(true) }} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
                  Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  style={{
                    width: '100%', padding: '10px 14px',
                    border: '1px solid #d1d5db', borderRadius: '4px',
                    fontSize: '15px', color: '#111827',
                    outline: 'none', boxSizing: 'border-box',
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
                  Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  style={{
                    width: '100%', padding: '10px 14px',
                    border: '1px solid #d1d5db', borderRadius: '4px',
                    fontSize: '15px', color: '#111827',
                    outline: 'none', boxSizing: 'border-box',
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
                  Message
                </label>
                <textarea
                  required
                  rows={6}
                  placeholder="Your message..."
                  style={{
                    width: '100%', padding: '10px 14px',
                    border: '1px solid #d1d5db', borderRadius: '4px',
                    fontSize: '15px', color: '#111827',
                    outline: 'none', resize: 'vertical', boxSizing: 'border-box',
                  }}
                />
              </div>
              <button type="submit" style={{
                background: '#e83a3a', color: '#ffffff',
                fontSize: '14px', fontWeight: '700',
                textTransform: 'uppercase', letterSpacing: '0.05em',
                padding: '12px 24px', borderRadius: '4px', border: 'none',
                cursor: 'pointer', alignSelf: 'flex-start',
              }}>
                Send Message
              </button>
            </form>
          ) : (
            <div style={{
              background: '#f0fdf4', border: '1px solid #86efac',
              borderRadius: '6px', padding: '20px',
              fontSize: '15px', color: '#166534',
            }}>
              Thanks for reaching out! We typically respond within 1–2 business days.
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
