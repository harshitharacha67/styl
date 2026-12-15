import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
export default function Loader() {
  const seen = () => { try { return sessionStorage.getItem('styl-loaded') === '1' } catch { return true } }
  const [done, setDone] = useState(seen)
  const ref = useRef(null), num = useRef(null)
  useEffect(() => {
    if (done) return
    const o = { v: 0 }
    const tl = gsap.timeline({ onComplete: () => { try { sessionStorage.setItem('styl-loaded', '1') } catch {} setDone(true) } })
    tl.to(o, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => { if (num.current) num.current.textContent = Math.round(o.v) } })
      .to(ref.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '+=.1')
    return () => tl.kill()
  }, [done])
  return done ? null : <div ref={ref} className="loader"><span className="serif">STYL</span><span ref={num} className="count">0</span></div>
}
