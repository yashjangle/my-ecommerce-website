import React, { useContext } from 'react'
import './ProductCard.css'
import { CartContext } from '../../CartContext'

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext)

  return (
    <div className='product-card'>
        <img src={product.images} alt={product.title} />
        <h3>{product.title}</h3>
        <p>₹{product.price}</p>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  )
}

export default ProductCard
