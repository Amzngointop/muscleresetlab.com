'use client'
import { useRef, useState } from 'react'

interface Props {
  children: React.ReactNode
}

export default function HorizontalScroll({ children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const startX = useRef(0)
  const scrollLeft = useRef(0)

  const onMouseDown = (e: React.MouseEvent) => {
    if (!ref.current) return
    setIsDragging(true)
    startX.current = e.pageX - ref.current.offsetLeft
    scrollLeft.current = ref.current.scrollLeft
    ref.current.style.cursor = 'grabbing'
  }

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !ref.current) return
    e.preventDefault()
    const x = e.pageX - ref.current.offsetLeft
    const walk = x - startX.current
    ref.current.scrollLeft = scrollLeft.current - walk
  }

  const onMouseUp = () => {
    setIsDragging(false)
    if (ref.current) ref.current.style.cursor = 'grab'
  }

  return (
    <div>
      <p style={{ fontSize: '13px', color: '#9ca3af', textAlign: 'center', marginBottom: '12px' }}>
        « Drag to view more
      </p>
      <div
        ref={ref}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        style={{
          display: 'flex',
          gap: '16px',
          overflowX: 'auto',
          cursor: 'grab',
          userSelect: 'none',
          scrollbarWidth: 'none',
          paddingBottom: '8px',
        }}
      >
        {children}
      </div>
    </div>
  )
}
