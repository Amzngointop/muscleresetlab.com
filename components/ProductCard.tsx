import { Product } from '@/data/products'

interface Props {
  product: Product
  showRank?: boolean
}

export default function ProductCard({ product, showRank = false }: Props) {
  return (
    <div className="card-hover" style={{
      background: '#ffffff',
      border: '1px solid #e5e8ef',
      borderRadius: '8px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{
        height: '200px',
        background: '#f8f9fb',
        padding: '16px',
        borderRadius: '8px 8px 0 0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <img
          src={product.imageUrl}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>

      <div style={{
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        flex: 1,
      }}>
        {product.badge && (
          <span style={{
            background: '#e83a3a', color: '#ffffff',
            fontSize: '11px', fontWeight: '700',
            textTransform: 'uppercase', letterSpacing: '0.06em',
            padding: '3px 8px', borderRadius: '3px',
            width: 'fit-content',
          }}>
            {product.badge}
          </span>
        )}
        {showRank && !product.badge && (
          <span style={{
            background: '#0d1020', color: '#ffffff',
            fontSize: '11px', fontWeight: '700',
            textTransform: 'uppercase', letterSpacing: '0.06em',
            padding: '3px 8px', borderRadius: '3px',
            width: 'fit-content',
          }}>
            #{product.rank}
          </span>
        )}
        <p style={{
          margin: 0,
          fontSize: '15px', fontWeight: '600',
          color: '#111827', lineHeight: '1.4',
        }}>
          {product.shortName}
        </p>
        <p style={{ margin: 0, fontSize: '13px', color: '#6b7280' }}>
          {product.bestFor}
        </p>
        <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="btn-amazon"
          >
            View on Amazon
          </a>
        </div>
      </div>
    </div>
  )
}
