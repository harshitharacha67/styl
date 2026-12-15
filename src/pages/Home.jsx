import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Runway from '../components/Runway.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Magnetic from '../components/Magnetic.jsx'
import Img from '../components/Img.jsx'
import { PRODUCTS, COLLECTIONS, byId, LOOKS } from '../data.js'
gsap.registerPlugin(ScrollTrigger)

const STATEMENT = 'STYL makes dresses and separates to be worn on repeat, cut in small runs, finished by hand and styled head to toe.'.split(' ')
const tilt = (e) => { const r = e.currentTarget.getBoundingClientRect(); gsap.to(e.currentTarget, { rotateY: ((e.clientX - r.left) / r.width - 0.5) * 8, rotateX: -((e.clientY - r.top) / r.height - 0.5) * 8, transformPerspective: 900, duration: 0.5 }) }
const untilt = (e) => gsap.to(e.currentTarget, { rotateX: 0, rotateY: 0, duration: 0.8 })

function Badge({ id, text, children }) {
  return (
    <div className="badge-wrap">
      <svg className="badge-spin" viewBox="0 0 200 200" aria-hidden>
        <defs><path id={id} d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
        <text><textPath href={`#${id}`}>{text}</textPath></text>
      </svg>
      <span className="badge-core">{children}</span>
    </div>
  )
}

export default function Home() {
  const root = useRef(null)
  const [sent, setSent] = useState(false), [email, setEmail] = useState(''), [err, setErr] = useState('')
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.badge-spin', { rotation: 360, duration: 20, repeat: -1, ease: 'none', transformOrigin: '50% 50%' })
      gsap.to('.tag', { y: -12, duration: 2.2, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.5 })
      gsap.utils.toArray('.cut').forEach((el, i) => {
        gsap.from(el, { opacity: 0, y: 80, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.statement', start: 'top 70%' }, delay: i * 0.15 })
        gsap.to(el, { yPercent: [-14, 10, -6][i], ease: 'none', scrollTrigger: { trigger: '.statement', start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      gsap.to('.ghost', { xPercent: -25, ease: 'none', scrollTrigger: { trigger: '.statement', start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.from('.eyebrow i', { scaleX: 0, transformOrigin: 'left', duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.statement', start: 'top 75%' } })
      gsap.from('.stat i', { scaleX: 0, transformOrigin: 'left', duration: 1.2, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.stats', start: 'top 85%' } })
      gsap.utils.toArray('.stat b').forEach((el) => { const o = { v: 0 }; gsap.to(o, { v: +el.dataset.to, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%' }, onUpdate: () => { el.textContent = Math.round(o.v) } }) })
      const mm = gsap.matchMedia()
      mm.add('(min-width:769px)', () => {
        const track = document.querySelector('.hs-track')
        const dist = () => track.scrollWidth - window.innerWidth + 80
        gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.hs', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true } })
        gsap.to('.hs-bar i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.hs', start: 'top top', end: () => '+=' + dist(), scrub: true } })
      })
      gsap.utils.toArray('.col img').forEach((im) => gsap.fromTo(im, { yPercent: -3 }, { yPercent: 3, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }))
      gsap.utils.toArray('.col').forEach((c) => gsap.from(c, { clipPath: 'inset(100% 0 0 0)', duration: 1.3, ease: 'power4.out', scrollTrigger: { trigger: c, start: 'top 85%' } }))
      gsap.fromTo('.w', { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.statement', start: 'top 75%', end: 'bottom 55%', scrub: true } })
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.camp', start: 'top top', end: '+=130%', pin: true, scrub: true } })
      tl.fromTo('.camp-bg', { clipPath: 'inset(14% 26% round 32px)' }, { clipPath: 'inset(0% 0% round 0px)', ease: 'none' }, 0)
        .fromTo('.camp h2', { opacity: 0, y: 60, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, ease: 'none' }, 0.15)
        .fromTo('.camp-img', { opacity: 0, y: 140, scale: 0.88 }, { opacity: 1, y: 0, scale: 1, ease: 'none' }, 0.3)
      gsap.from('.story-img', { y: 80, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.story', start: 'top 70%' } })
      gsap.from('.nl > *', { y: 40, opacity: 0, stagger: 0.12, duration: 0.9, scrollTrigger: { trigger: '.nl', start: 'top 80%' } })
      return () => mm.revert()
    }, root)
    return () => ctx.revert()
  }, [])
  const subscribe = (e) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Enter a valid email address, like name@example.com.'); setErr(''); setSent(true) }
  return (
    <div ref={root}>
      <Runway />
      <section className="statement light">
        <div className="st-left">
          <span className="eyebrow"><i />Our approach</span>
          <p className="serif">{STATEMENT.map((w, i) => <span className="w" key={i}>{w} </span>)}</p>
        </div>
        <div className="collage" aria-hidden>
          <span className="ghost serif">STYL</span>
          <Img className="cut c1" src={LOOKS[1].img} n={0} alt="" loading="lazy" />
          <Img className="cut c2" src={LOOKS[4].img} n={3} alt="" loading="lazy" />
          <Img className="cut c3" src={LOOKS[7].img} n={0} alt="" loading="lazy" />
          <Badge id="b1" text="STYL · Your Style · Your Statement · ">★</Badge>
          <span className="tag t1">Small runs</span>
          <span className="tag t2">Styled head to toe</span>
        </div>
      </section>
      <section className="stats light">
        {[[LOOKS.length, 'Looks on the runway'], [PRODUCTS.length, 'Pieces to mix and match'], [COLLECTIONS.length, 'Collections']].map(([n, l]) => (
          <div className="stat" key={l}><i /><b data-to={n}>0</b><span>{l}</span></div>
        ))}
      </section>
      <section className="hs light">
        <div className="hs-head"><h2 className="serif">Featured collection</h2><span className="muted">Scroll to explore</span></div>
        <div className="hs-track">{PRODUCTS.slice(0, 8).map((p) => <div className="slide" key={p.id}><ProductCard p={p} /></div>)}</div>
        <div className="hs-bar"><i /></div>
      </section>
      <section className="light collections">
        <div className="col-head"><h2 className="serif">Collections</h2>
          <Link to="/shop" className="badge-link" aria-label="Shop everything"><Badge id="b2" text="Shop all · Shop all · Shop all · "><ArrowUpRight size={22} /></Badge></Link></div>
        <div className="col-grid">
          {COLLECTIONS.map((c) => { const p = byId(c.id); return (
            <Link key={c.name} to={`/shop?cat=${encodeURIComponent(c.name)}`} className="col" onMouseMove={tilt} onMouseLeave={untilt} data-cursor="View">
              <Img src={p.img} n={c.n} alt="" loading="lazy" /><div className="col-text"><h3 className="serif">{c.name}</h3><p>{c.line}</p></div>
            </Link>) })}
        </div>
      </section>
      <section className="dark story">
        <div className="story-img"><Img src={LOOKS[2].img} n={2} alt="STYL atelier" loading="lazy" /></div>
        <div className="story-text"><h2 className="serif">Made slowly, worn often.</h2>
          <p>STYL began with one question: why should a dress made for one evening be worn once? Each piece is cut from deadstock and responsibly sourced fabrics, in small runs, with a silhouette meant to outlast the season.</p></div>
      </section>
      <section className="camp dark"><div className="camp-bg" /><h2 className="serif">A NEW EXPRESSION<br />OF STYLE.</h2><Img className="camp-img" src={LOOKS[8].img} n={1} alt="" /></section>
      <section className="light newsletter nl">
        <h2 className="serif">Join the list</h2><p className="muted">New collections and private previews, a few times a year.</p>
        {sent ? <p className="serif big" role="status">Thank you. You are on the list.</p> : (
          <form onSubmit={subscribe} noValidate>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" aria-label="Email address" />
            <Magnetic><button className="btn" type="submit">Subscribe</button></Magnetic>{err && <p className="err" role="alert">{err}</p>}
          </form>)}
      </section>
    </div>
  )
}
