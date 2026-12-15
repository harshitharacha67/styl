import Img from './Img.jsx'
import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { money } from '../data.js'
import { useStore } from '../store.jsx'
export default function ProductCard({ p }) {
  const { wish, toggleWish } = useStore()
  const on = wish.includes(p.id)
  return (
    <article className="pcard">
      <Link to={`/product/${p.id}`} className="pcard-img"><Img src={p.img} n={p.n} alt={p.name} loading="lazy" /></Link>
      <button className={'wish' + (on ? ' on' : '')} onClick={() => toggleWish(p.id)} aria-label={on ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={on}><Heart size={16} fill={on ? 'currentColor' : 'none'} /></button>
      <div className="pcard-info">
        <div><Link to={`/product/${p.id}`} className="serif">{p.name}</Link><span className="muted">{p.category}</span></div>
        <span>{money(p.price)}</span>
      </div>
    </article>
  )
}
