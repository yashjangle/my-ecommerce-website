import React from 'react'
import './ProductDetails.css'
import { useParams, Link } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../../CartContext'
import { allData } from '../../data/data'




const ProductDetails = () => {
    const {id} = useParams()
    const {addToCart} = useContext(CartContext)
    const product = allData.products.find((p) => p.id === parseInt(id))

    if (!product) return <h2>Product not found</h2>

  return (
    <div className='product-details'>
        <h2>{product.title}</h2>
         <img src={product.thumbnail} alt={product.title} width="200" />
         <p>{product.description}</p>
      <p><b>Price:</b> ${product.price}</p>
      <p><b>Brand:</b> {product.brand}</p>
      <p><b>Category:</b> {product.category}</p>
      <p><b>Rating:</b> ⭐ {product.rating}</p>
      <p><b>Stock:</b> {product.stock} left</p>
       <div className='button-group'>
    <button onClick={() => addToCart(product)}>Add to Cart</button>
    <Link to="/products" className="back-btn">Back to Products</Link>
</div>

    </div>
  )
}

export default ProductDetails