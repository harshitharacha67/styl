import { createContext, useContext, useEffect, useState, useCallback } from 'react'
const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load('styl-cart', []))
  const [wish, setWish] = useState(() => load('styl-wish', []))
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  useEffect(() => { try { localStorage.setItem('styl-cart', JSON.stringify(cart)) } catch {} }, [cart])
  useEffect(() => { try { localStorage.setItem('styl-wish', JSON.stringify(wish)) } catch {} }, [wish])
  const add = useCallback((id, size, color, qty = 1, look) => {
    setCart((c) => {
      const i = c.findIndex((x) => x.id === id && x.size === size && x.color === color && x.look === look)
      if (i > -1) return c.map((x, j) => (j === i ? { ...x, qty: x.qty + qty } : x))
      return [...c, { id, size, color, qty, look }]
    })
    setCartOpen(true)
  }, [])
  const setQty = (k, qty) => setCart((c) => c.map((x, i) => (i === k ? { ...x, qty: Math.max(1, qty) } : x)))
  const remove = (k) => setCart((c) => c.filter((_, i) => i !== k))
  const clear = () => setCart([])
  const toggleWish = (id) => setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]))
  const count = cart.reduce((s, x) => s + x.qty, 0)
  return <Ctx.Provider value={{ cart, wish, add, setQty, remove, clear, toggleWish, count, cartOpen, setCartOpen, searchOpen, setSearchOpen }}>{children}</Ctx.Provider>
}
