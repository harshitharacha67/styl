import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { LOOKS, byId, money, art } from '../data.js'
import { useStore } from '../store.jsx'
import Img from './Img.jsx'

const N = LOOKS.length, STEP = (Math.PI * 2) / N, R = 6.4, CW = 3.2, CH = 4.5
const wrap = (a) => ((((a + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI

export default function Runway() {
  const mount = useRef(null), pins = useRef([]), api = useRef({})
  const [idx, setIdx] = useState(0)
  const [open, setOpen] = useState(false)
  const [focus, setFocus] = useState(null)

  useEffect(() => {
    const el = mount.current
    let w = el.clientWidth, h = el.clientHeight
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); renderer.setSize(w, h)
    el.appendChild(renderer.domElement)
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(46, w / h, 0.1, 60); camera.position.set(0, 0, 2.4)
    const ring = new THREE.Group(); scene.add(ring)
    // rounded-corner alpha mask
    const ac = document.createElement('canvas'); ac.width = 128; ac.height = 180
    const g = ac.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 128, 180); g.fillStyle = '#fff'; g.beginPath()
    g.roundRect ? g.roundRect(0, 0, 128, 180, 14) : g.rect(0, 0, 128, 180); g.fill()
    const alpha = new THREE.CanvasTexture(ac)
    // soft floor shadow
    const sc = document.createElement('canvas'); sc.width = sc.height = 128
    const sg = sc.getContext('2d'), gr = sg.createRadialGradient(64, 64, 0, 64, 64, 64)
    gr.addColorStop(0, 'rgba(0,0,0,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); sg.fillStyle = gr; sg.fillRect(0, 0, 128, 128)
    const shadowTex = new THREE.CanvasTexture(sc)
    const textures = [alpha, shadowTex]
    const load = (src, fb, done) => { const im = new Image(); let tried = false; im.onload = () => done(im); im.onerror = () => { if (!tried) { tried = true; im.src = fb } }; im.src = src }

    const cards = LOOKS.map((L, i) => {
      const a = i * STEP, grp = new THREE.Group()
      grp.position.set(Math.sin(a) * R, 0, -Math.cos(a) * R); grp.rotation.y = -a
      const mat = new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false })
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(CW, CH), mat); grp.add(mesh); mesh.visible = false
      const sm = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(CW * 1.3, 1), sm); sh.rotation.x = -Math.PI / 2; sh.position.y = -CH / 2 - 0.02; sh.visible = !L.crop; grp.add(sh)
      ring.add(grp)
      load(L.img, art(L.n), (im) => {
        const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4
        const ia = im.width / im.height, ca = CW / CH
        if (ia > ca) { t.repeat.x = ca / ia; t.offset.x = (1 - t.repeat.x) / 2 } else { t.repeat.y = ia / ca; t.offset.y = (1 - t.repeat.y) / 2 }
        t.needsUpdate = true; textures.push(t); mat.map = t; mesh.visible = true; mat.color.set(0xffffff); mat.needsUpdate = true
      })
      return { grp, mesh, mat, sm, a }
    })

    const S = { rot: -STEP * 2, target: 0, drag: false, vel: 0, lastX: 0, idx: 0, px: 0, py: 0 }
    gsap.from(ring.scale, { x: 0.7, y: 0.7, z: 0.7, duration: 1.8, ease: 'power3.out', delay: 0.2 })
    const snap = (extra = 0) => { S.target = Math.round((S.target + extra) / STEP) * STEP }
    const go = (i) => { S.target += wrap(i * STEP - S.target) ; snap() }
    api.current = { go, next: () => { S.target = Math.round(S.target / STEP) * STEP + STEP }, prev: () => { S.target = Math.round(S.target / STEP) * STEP - STEP }, get idx() { return S.idx } }

    el.style.touchAction = 'pan-y'
    const down = (e) => { S.drag = true; S.lastX = e.clientX; S.vel = 0; el.setPointerCapture?.(e.pointerId) }
    const move = (e) => {
      const r = el.getBoundingClientRect(); S.px = (e.clientX - r.left) / r.width - 0.5; S.py = (e.clientY - r.top) / r.height - 0.5
      if (!S.drag) return
      const dx = e.clientX - S.lastX; S.lastX = e.clientX; S.target -= dx * 0.006; S.vel = -dx * 0.006
    }
    const up = () => { if (!S.drag) return; S.drag = false; snap(S.vel * 14) }
    let wt
    const wheel = (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); S.target += e.deltaX * 0.004; clearTimeout(wt); wt = setTimeout(() => snap(), 140) } }
    const key = (e) => { if (/input|textarea/i.test(e.target.tagName)) return; const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return
      if (e.key === 'ArrowRight') api.current.next(); if (e.key === 'ArrowLeft') api.current.prev() }
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
    el.addEventListener('wheel', wheel, { passive: false }); window.addEventListener('keydown', key)

    const ro = new ResizeObserver(() => { w = el.clientWidth; h = el.clientHeight; renderer.setSize(w, h); camera.aspect = w / h; camera.fov = w < 700 ? 58 : 46; camera.updateProjectionMatrix() })
    ro.observe(el)
    const v = new THREE.Vector3(), clock = new THREE.Clock(); let raf
    const tick = () => {
      raf = requestAnimationFrame(tick); const t = clock.getElapsedTime()
      S.rot += (S.target - S.rot) * (S.drag ? 0.35 : 0.075); ring.rotation.y = S.rot
      camera.position.x += (S.px * 0.6 - camera.position.x) * 0.05; camera.position.y += (-S.py * 0.4 - camera.position.y) * 0.05; camera.lookAt(0, 0, -R)
      cards.forEach((c, i) => {
        const d = Math.abs(wrap(c.a - S.rot)), f = Math.max(0, 1 - d / STEP)
        c.grp.scale.setScalar(1 + 0.16 * f); c.grp.position.y = Math.sin(t * 0.8 + i * 1.3) * 0.07
        c.mat.opacity = THREE.MathUtils.clamp(1.7 - d * 0.9, 0.25, 1)
        c.sm.opacity = c.mat.opacity
      })
      const ai = ((Math.round(S.rot / STEP) % N) + N) % N
      if (ai !== S.idx) { S.idx = ai; setIdx(ai) }
      scene.updateMatrixWorld(true)
      const settled = !S.drag && Math.abs(S.target - S.rot) < 0.02, c = cards[S.idx]
      ;[0, 1, 2].forEach((k) => {
        const p = LOOKS[S.idx].pins[k], pe = pins.current[k]; if (!pe) return
        if (!p) { pe.style.opacity = 0; pe.style.pointerEvents = 'none'; return }
        v.set(p[0] * CW, p[1] * CH, 0.02); c.mesh.localToWorld(v); v.project(camera)
        pe.style.transform = `translate(${(v.x * 0.5 + 0.5) * w}px,${(-v.y * 0.5 + 0.5) * h}px) translate(-50%,-50%)`
        pe.style.opacity = settled ? 1 : 0; pe.style.pointerEvents = settled ? 'auto' : 'none'
      })
      renderer.render(scene, camera)
    }
    tick()
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); clearTimeout(wt); window.removeEventListener('keydown', key)
      el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); el.removeEventListener('wheel', wheel)
      textures.forEach((t) => t.dispose()); cards.forEach((c) => { c.mesh.geometry.dispose(); c.mat.dispose() }); renderer.dispose(); renderer.domElement.remove()
    }
  }, [])

  const look = LOOKS[idx]
  return (
    <section className="runway" id="runway">
      <div className="rw-head">
        <h1 className="serif">Try the Look.</h1>
        <p>Ten looks, styled head to toe. Drag the runway, then tap a pin to see the piece.</p>
      </div>
      <div className="rw-stage">
        <div ref={mount} className="rw-canvas" data-cursor="Drag" />
        {[0, 1, 2].map((k) => (
          <button key={k} ref={(e) => (pins.current[k] = e)} className="pin" onClick={() => { setFocus(k); setOpen(true) }} aria-label={`Show piece ${k + 1} of ${look.name}`}><i />{k + 1}</button>
        ))}
        <button className="rw-arrow l icon dark" onClick={() => api.current.prev()} aria-label="Previous look"><ChevronLeft size={18} /></button>
        <button className="rw-arrow r icon dark" onClick={() => api.current.next()} aria-label="Next look"><ChevronRight size={18} /></button>
      </div>
      <div className="rw-foot">
        <ol className="rw-index">
          {LOOKS.map((l, i) => <li key={l.id}><button className={i === idx ? 'on' : ''} onClick={() => api.current.go(i)}><span>{String(i + 1).padStart(2, '0')}</span> {l.name}</button></li>)}
        </ol>
        <button className="btn" onClick={() => { setFocus(null); setOpen(true) }}>Shop this look</button>
      </div>
      {open && <Panel key={look.id} look={look} focus={focus} onClose={() => setOpen(false)} />}
    </section>
  )
}

function Panel({ look, focus, onClose }) {
  const { add } = useStore()
  const pieces = look.pieces.map(byId)
  const [sizes, setSizes] = useState({}), [warn, setWarn] = useState({}), [done, setDone] = useState(false)
  const ref = useRef(null)
  useEffect(() => { gsap.fromTo(ref.current, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }); gsap.from('.piece', { y: 24, opacity: 0, stagger: 0.08, delay: 0.15, duration: 0.6 }) }, [])
  const total = pieces.reduce((s, p) => s + p.price, 0)
  const pick = (p, s) => { setSizes({ ...sizes, [p.id]: s }); setWarn({ ...warn, [p.id]: false }) }
  const addOne = (p) => { if (!sizes[p.id]) return setWarn({ ...warn, [p.id]: true }); add(p.id, sizes[p.id], p.colors[0][0], 1) }
  const addAll = () => {
    const miss = pieces.filter((p) => !sizes[p.id])
    if (miss.length) return setWarn(Object.fromEntries(miss.map((p) => [p.id, true])))
    pieces.forEach((p) => add(p.id, sizes[p.id], p.colors[0][0], 1, look.id)); setDone(true)
  }
  return (
    <aside className="panel" ref={ref} data-lenis-prevent aria-label={`In this look: ${look.name}`}>
      <div className="panel-head"><div><h3 className="serif">In this look</h3><span className="muted">{look.name} · {pieces.length} pieces</span></div><button className="icon dark" onClick={onClose} aria-label="Close"><X size={16} /></button></div>
      <ul>
        {pieces.map((p, k) => (
          <li key={p.id} className={'piece' + (focus === k ? ' hl' : '')}>
            <div className="piece-top">
              <div className="thumb"><Img src={p.img} n={p.n} alt={p.name} /><b>{k + 1}</b></div>
              <div><span className="muted">STYL</span><Link className="serif" to={`/product/${p.id}`}>{p.name}</Link></div><span>{money(p.price)}</span>
            </div>
            <h4>{p.type === 'shoe' ? 'Shoe size' : 'Size'}</h4>
            <div className="sizes">{p.sizes.map((s) => <button key={s} className={sizes[p.id] === s ? 'size on' : 'size'} onClick={() => pick(p, s)} aria-pressed={sizes[p.id] === s}>{s}</button>)}</div>
            {warn[p.id] && <p className="err" role="alert">Choose a size first.</p>}
            <button className="btn full sm" onClick={() => addOne(p)}>Add to bag — {p.name}</button>
          </li>
        ))}
      </ul>
      <div className="bundle">
        <div><b className="serif">Complete the look</b><span className="muted">Bundle all {pieces.length} and save 10%</span></div>
        <div className="prices"><s>{money(total)}</s><b>{money(total * 0.9)}</b></div>
        <button className="btn light full" onClick={addAll}>{done ? 'Full look in your bag' : `Add full look — ${money(total * 0.9)}`}</button>
      </div>
    </aside>
  )
}
