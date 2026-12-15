import Img from '../components/Img.jsx'
import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Heart, Minus, Plus } from 'lucide-react'
import { byId, money, PRODUCTS } from '../data.js'
import { useStore } from '../store.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Magnetic from '../components/Magnetic.jsx'
export default function Product() {
  const { id } = useParams()
  const p = byId(id)
  return p ? <Detail key={p.id} p={p} /> : (
    <section className="light page"><h1 className="serif">Product not found</h1><Link className="btn" to="/shop">Back to shop</Link></section>
  )
}
function Detail({ p }) {
  const { add, wish, toggleWish } = useStore()
  const [size, setSize] = useState('')
  const [color, setColor] = useState(p.colors[0][0])
  const [qty, setQty] = useState(1)
  const [warn, setWarn] = useState(false)
  const on = wish.includes(p.id)
  const related = PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category).concat(PRODUCTS.filter((x) => x.id !== p.id && x.category !== p.category)).slice(0, 3)
  const submit = () => { if (!size) return setWarn(true); add(p.id, size, color, qty) }
  return (
    <>
      <section className="light detail">
        <div className="detail-img"><Img src={p.img} n={p.n} alt={p.name} /></div>
        <div className="detail-info">
          <Link to={`/shop?cat=${encodeURIComponent(p.category)}`} className="muted">{p.category}</Link>
          <h1 className="serif">{p.name}</h1>
          <p className="price">{money(p.price)}</p>
          <p className="desc">{p.desc}</p>
          <h4>Colour: {color}</h4>
          <div className="swatches">{p.colors.map(([n, h]) => <button key={n} className={color === n ? 'sw on' : 'sw'} style={{ background: h }} onClick={() => setColor(n)} aria-label={n} aria-pressed={color === n} />)}</div>
          <h4>Size</h4>
          <div className="sizes">{p.sizes.map((s) => <button key={s} className={size === s ? 'size on' : 'size'} onClick={() => { setSize(s); setWarn(false) }} aria-pressed={size === s}>{s}</button>)}</div>
          {warn && <p className="err" role="alert">Select a size to add this dress to your bag.</p>}
          <div className="buy">
            <div className="qty"><button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity"><Minus size={14} /></button><span>{qty}</span><button onClick={() => setQty(qty + 1)} aria-label="Increase quantity"><Plus size={14} /></button></div>
            <Magnetic><button className="btn" onClick={submit}>Add to bag</button></Magnetic>
            <button className={'icon dark' + (on ? ' on' : '')} onClick={() => toggleWish(p.id)} aria-label={on ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={on}><Heart size={16} fill={on ? 'currentColor' : 'none'} /></button>
          </div>
        </div>
      </section>
      <section className="light related"><h2 className="serif">You may also like</h2><div className="grid">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div></section>
    </>
  )
}
