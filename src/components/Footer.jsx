import { Link } from 'react-router-dom'
import { Instagram, Twitter, Youtube } from 'lucide-react'
import { CATEGORIES } from '../data.js'
export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="foot-grid">
        <div><div className="logo">STYL</div><p className="muted">Your Style. Your Statement.</p></div>
        <div><h4>Shop</h4>{CATEGORIES.map((c) => <Link key={c} to={`/shop?cat=${encodeURIComponent(c)}`}>{c}</Link>)}</div>
        <div><h4>Customer support</h4><a href="mailto:care@styl.example">care@styl.example</a><a href="tel:+10000000000">+1 (000) 000-0000</a><span className="muted">Mon–Fri, 9am–6pm</span></div>
        <div><h4>Follow</h4><div className="socials">
          <a className="icon" href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16} /></a>
          <a className="icon" href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"><Twitter size={16} /></a>
          <a className="icon" href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={16} /></a></div></div>
      </div>
      <p className="muted copy">© {new Date().getFullYear()} STYL. All rights reserved.</p>
    </footer>
  )
}
