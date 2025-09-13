import React, { useContext } from 'react'
import './Header.css'
import { Link } from 'react-router-dom'
import { CartContext } from '../../CartContext'

const Header = () => {
  const { cart } = useContext(CartContext)
  const cartCount = cart.length

  return (
    <header className='header'>
      <div className='logo'><Link to='/'>Shopzilla</Link></div>
      <nav className='nav'>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart" className="cart-link">
          Cart
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
        <Link to="/admin">Admin</Link>
        <Link to="/auth">Login</Link>
      </nav>
    </header>
  )
}

export default Header
