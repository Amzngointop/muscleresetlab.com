'use client'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
}

interface Props {
  items: FAQItem[]
  slug: string
}

export default function FAQ({ items, slug }: Props) {
  const [open, setOpen] = useState<number | null>(null)

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  return (
    <section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <h2 style={{
        fontSize: '28px', fontWeight: '700', color: '#111827',
        marginBottom: '24px',
      }}>
        Frequently Asked Questions
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {items.map((item, i) => (
          <div key={i} style={{
            border: '1px solid #e5e8ef',
            borderRadius: '6px',
            overflow: 'hidden',
          }}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              style={{
                width: '100%', background: 'none', border: 'none',
                padding: '16px 20px',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                cursor: 'pointer', textAlign: 'left',
              }}
            >
              <span style={{ fontSize: '15px', fontWeight: '600', color: '#111827', flex: 1, paddingRight: '16px' }}>
                {item.question}
              </span>
              <ChevronDown size={18} color="#6b7280" style={{
                transform: open === i ? 'rotate(180deg)' : 'rotate(0)',
                transition: 'transform 200ms', flexShrink: 0,
              }} />
            </button>
            {open === i && (
              <div style={{ padding: '0 20px 16px', fontSize: '15px', color: '#4b5563', lineHeight: '1.6' }}>
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
