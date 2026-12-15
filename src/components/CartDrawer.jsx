import Img from './Img.jsx'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { X, Minus, Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useStore } from '../store.jsx'
import { byId, money } from '../data.js'
export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQty, remove, clear } = useStore()
  const [done, setDone] = useState(false)
  const items = cart.map((x, k) => ({ ...x, k, p: byId(x.id) })).filter((x) => x.p)
  const line = (x) => x.p.price * x.qty * (x.look ? 0.9 : 1)
  const total = items.reduce((s, x) => s + line(x), 0)
  const close = () => { setCartOpen(false); setDone(false) }
  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div className="scrim" onClick={close} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside className="drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.4, ease: [0.22, 1, 0.36, 1] }} aria-label="Shopping bag">
            <div className="drawer-head"><h2 className="serif">Your bag</h2><button className="icon" onClick={close} aria-label="Close bag"><X size={16} /></button></div>
            {done ? (
              <div className="empty"><p className="serif big">Thank you.</p><p className="muted">This is a demo store, so no payment was taken. Your bag has been cleared.</p><button className="btn" onClick={close}>Keep browsing</button></div>
            ) : !items.length ? (
              <div className="empty"><p className="muted">Your bag is empty.</p><Link className="btn" to="/shop" onClick={close}>Shop the collection</Link></div>
            ) : (
              <>
                <ul className="lines" data-lenis-prevent>
                  {items.map((x) => (
                    <li key={x.k}>
                      <Img src={x.p.img} n={x.p.n} alt={x.p.name} />
                      <div>
                        <Link to={`/product/${x.id}`} className="serif" onClick={close}>{x.p.name}</Link>
                        <span className="muted">{x.color} · {x.size}{x.look ? ' · Look bundle −10%' : ''}</span>
                        <div className="qty sm">
                          <button onClick={() => setQty(x.k, x.qty - 1)} aria-label="Decrease quantity"><Minus size={12} /></button><span>{x.qty}</span>
                          <button onClick={() => setQty(x.k, x.qty + 1)} aria-label="Increase quantity"><Plus size={12} /></button>
                        </div>
                      </div>
                      <div className="right"><span>{money(line(x))}</span><button className="link" onClick={() => remove(x.k)}>Remove</button></div>
                    </li>
                  ))}
                </ul>
                <div className="drawer-foot">
                  <div className="row"><span>Subtotal</span><span>{money(total)}</span></div>
                  <button className="btn full" onClick={() => { clear(); setDone(true) }}>Checkout</button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
