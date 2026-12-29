import { useEffect, useRef, useState } from 'react'

// A cursor-following orange glow, matching the brand signal color.
// The orange dot itself is a CSS cursor image (see index.css).
// It scales up over anything interactive (links, buttons, [data-cursor-hover]).
export default function CustomCursor() {
  const glowRef = useRef(null)
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onMove = (e) => {
      // Move the glow on the mouse event itself: no easing, no trail.
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
      }
      setVisible(true)
      const el = e.target.closest?.(
        'a, button, [role="button"], input, [data-cursor-hover]'
      )
      setHovering(Boolean(el))
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div
      className="cursor-glow pointer-events-none fixed inset-0 z-[999] hidden md:block"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.3s ease' }}
      aria-hidden="true"
    >
      <div
        ref={glowRef}
        className="fixed top-0 left-0 rounded-full"
        style={{
          width: hovering ? 140 : 90,
          height: hovering ? 140 : 90,
          background:
            'radial-gradient(circle, rgba(255,90,31,0.35) 0%, rgba(255,90,31,0.12) 45%, rgba(255,90,31,0) 72%)',
          transition: 'width 0.35s cubic-bezier(.2,.8,.2,1), height 0.35s cubic-bezier(.2,.8,.2,1)',
          willChange: 'transform',
        }}
      />
    </div>
  )
}
