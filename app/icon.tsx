import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    <div style={{
      background: 'linear-gradient(135deg, #e83a3a 0%, #c62828 100%)',
      width: '100%', height: '100%',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      borderRadius: '6px', fontFamily: 'sans-serif',
      fontSize: '16px', fontWeight: '900', color: 'white',
    }}>MR</div>
  )
}
