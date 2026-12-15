import { art } from '../data.js'
export default function Img({ src, n = 0, alt = '', ...r }) {
  return <img src={src} alt={alt} onError={(e) => { const t = e.currentTarget; if (!t.dataset.fb) { t.dataset.fb = 1; t.src = art(n) } }} {...r} />
}
