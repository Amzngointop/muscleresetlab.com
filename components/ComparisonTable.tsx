import { Product } from '@/data/products'

interface Props {
  products: Product[]
}

export default function ComparisonTable({ products }: Props) {
  return (
    <div style={{ overflowX: 'auto', marginBottom: '40px' }}>
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        border: '1px solid #e5e8ef',
        borderRadius: '8px',
        overflow: 'hidden',
        fontSize: '14px',
      }}>
        <thead>
          <tr style={{ background: '#0d1020' }}>
            {['Product', 'Best For', 'Key Feature', 'Top Con', 'Link'].map(h => (
              <th key={h} style={{
                padding: '14px 16px',
                fontSize: '12px', fontWeight: '700',
                textTransform: 'uppercase', letterSpacing: '0.06em',
                color: '#ffffff', textAlign: 'left',
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map((p, i) => (
            <tr key={p.id} className={i % 2 === 0 ? 'table-row-even' : 'table-row-odd'}>
              <td style={{ padding: '14px 16px', fontWeight: '600', color: '#111827', borderBottom: '1px solid #e5e8ef' }}>
                {p.shortName}
              </td>
              <td style={{ padding: '14px 16px', color: '#374151', borderBottom: '1px solid #e5e8ef' }}>
                {p.bestFor}
              </td>
              <td style={{ padding: '14px 16px', color: '#374151', borderBottom: '1px solid #e5e8ef' }}>
                {p.pros[0]}
              </td>
              <td style={{ padding: '14px 16px', color: '#374151', borderBottom: '1px solid #e5e8ef' }}>
                {p.cons[0]}
              </td>
              <td style={{ padding: '14px 16px', borderBottom: '1px solid #e5e8ef' }}>
                <a
                  href={p.affiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="table-link"
                >
                  View
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
