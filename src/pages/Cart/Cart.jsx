import React, { useContext } from 'react'
import './Cart.css'
import { CartContext } from '../../CartContext'
import { Link } from 'react-router-dom'

const Cart = () => {
    const { cart, removeFromCart } = useContext(CartContext)

    if(cart.length === 0) return <h2 className="empty-cart">Your cart is empty</h2>

    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)

    return (
        <div className='cart'>
            <h2>Your Cart</h2>
            {cart.map((item, index) => (
                <div key={index} className='cart-item'>
                    <img src={item.images} alt={item.title} />
                    <div className='cart-item-info'>
                        <p className='cart-item-title'>{item.title}</p>
                        <p className='cart-item-price'>${item.price}</p>
                        <button className='remove-btn' onClick={() => removeFromCart(index)}>Remove</button>
                    </div>
                </div>
            ))}
            <h3 className='cart-total'>Total: ${totalPrice}</h3>
            <Link to="/checkout">
                <button className="checkout-btn">Proceed to Checkout</button>
            </Link>
        </div>
    )
}

export default Cart
