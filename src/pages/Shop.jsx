import { useSearchParams, Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { PRODUCTS, CATEGORIES } from '../data.js'
import { useStore } from '../store.jsx'
export default function Shop({ wishlist, notFound }) {
  const [sp, setSp] = useSearchParams()
  const { wish } = useStore()
  const cat = sp.get('cat') || '', q = sp.get('q') || '', sort = sp.get('sort') || ''
  const set = (k, v) => { const n = new URLSearchParams(sp); v ? n.set(k, v) : n.delete(k); setSp(n) }
  let list = PRODUCTS.filter((p) => (!wishlist || wish.includes(p.id)) && (!cat || p.category === cat) && (!q || (p.name + p.category).toLowerCase().includes(q.toLowerCase())))
  if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price)
  if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price)
  return (
    <section className="light page">
      <h1 className="serif">{notFound ? 'Page not found' : wishlist ? 'Wishlist' : cat || 'All dresses'}</h1>
      {notFound && <p className="muted">That page does not exist. Browse the collection instead.</p>}
      {!wishlist && !notFound && (
        <div className="filters">
          <div className="chips">
            <button className={!cat ? 'chip on' : 'chip'} onClick={() => set('cat', '')}>All</button>
            {CATEGORIES.map((c) => <button key={c} className={cat === c ? 'chip on' : 'chip'} onClick={() => set('cat', c)}>{c}</button>)}
          </div>
          <input className="mini" value={q} onChange={(e) => set('q', e.target.value)} placeholder="Search" aria-label="Search products" />
          <select value={sort} onChange={(e) => set('sort', e.target.value)} aria-label="Sort">
            <option value="">Featured</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option>
          </select>
        </div>
      )}
      {list.length ? <div className="grid">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div> : (
        <div className="empty-page"><p className="muted">{wishlist ? 'Nothing saved yet. Tap the heart on any dress to save it here.' : 'No dresses match those filters.'}</p><Link className="btn" to="/shop">View all dresses</Link></div>
      )}
    </section>
  )
}
