import Img from './Img.jsx'
import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, ShoppingBag, Mail, Menu, X, Heart } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useStore } from '../store.jsx'
import { PRODUCTS, CATEGORIES, money } from '../data.js'

export default function Nav() {
  const { count, setCartOpen, searchOpen, setSearchOpen, wish } = useStore()
  const [menu, setMenu] = useState(false)
  const [q, setQ] = useState('')
  const nav = useNavigate()
  const input = useRef(null)
  useEffect(() => { if (searchOpen) input.current?.focus() }, [searchOpen])
  const results = q.trim() ? PRODUCTS.filter((p) => (p.name + p.category).toLowerCase().includes(q.toLowerCase())) : []
  const go = (to) => { setMenu(false); setSearchOpen(false); setQ(''); nav(to) }
  const contact = () => { setMenu(false); window.__lenis ? window.__lenis.scrollTo('#contact') : document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }
  return (
    <header className="nav">
      <Link to="/" className="logo" onClick={() => setMenu(false)}>STYL</Link>
      <nav className="nav-links" aria-label="Primary">
        <Link to="/shop">Shop</Link>
        {CATEGORIES.slice(0, 2).map((c) => <Link key={c} to={`/shop?cat=${encodeURIComponent(c)}`}>{c}</Link>)}
      </nav>
      <div className="nav-icons">
        <button className="icon" onClick={() => setSearchOpen(true)} aria-label="Search"><Search size={16} /></button>
        <Link className="icon" to="/wishlist" aria-label={`Wishlist, ${wish.length} items`}><Heart size={16} /></Link>
        <button className="icon" onClick={() => setCartOpen(true)} aria-label={`Shopping bag, ${count} items`}><ShoppingBag size={16} />{count > 0 && <b className="badge">{count}</b>}</button>
        <button className="icon hide-sm" onClick={contact} aria-label="Contact"><Mail size={16} /></button>
        <button className="icon show-sm" onClick={() => setMenu(!menu)} aria-label="Menu">{menu ? <X size={16} /> : <Menu size={16} />}</button>
      </div>
      <AnimatePresence>
        {menu && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <button onClick={() => go('/shop')}>Shop all</button>
            {CATEGORIES.map((c) => <button key={c} onClick={() => go(`/shop?cat=${encodeURIComponent(c)}`)}>{c}</button>)}
            <button onClick={() => go('/wishlist')}>Wishlist</button>
            <button onClick={contact}>Contact</button>
          </motion.div>
        )}
        {searchOpen && (
          <motion.div data-lenis-prevent className="search-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-label="Search">
            <button className="icon close" onClick={() => { setSearchOpen(false); setQ('') }} aria-label="Close search"><X size={16} /></button>
            <form onSubmit={(e) => { e.preventDefault(); go(`/shop?q=${encodeURIComponent(q)}`) }}>
              <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search dresses, gowns, collections" aria-label="Search products" />
            </form>
            <ul>
              {results.map((p) => <li key={p.id}><button onClick={() => go(`/product/${p.id}`)}><Img src={p.img} n={p.n} alt="" /><span className="serif">{p.name}</span><span className="muted">{money(p.price)}</span></button></li>)}
              {q.trim() && !results.length && <li className="muted pad">No matches for “{q}”. Try “gown” or “velvet”.</li>}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
