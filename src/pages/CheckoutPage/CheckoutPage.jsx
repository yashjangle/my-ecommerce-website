import React, { useContext, useState } from 'react'
import './CheckoutPage.css'
import { CartContext } from '../../CartContext'
import { useNavigate } from 'react-router-dom'

const CheckoutPage = () => {
    const navigate = useNavigate()
    const {cart} = useContext(CartContext)
    const [form, setForm] = useState({
        name: "",
        address: "",
        payment: "cod",
    })

    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit= (e) => {
        e.preventDefault()
        navigate("/success")
    }

    if(cart.length === 0)
        return <h2>Your cart is empty. Please add items.</h2>

  return (
    <div className='checkout-container'>
        <h2>Checkout</h2>
        <h3>Total: ${totalPrice}</h3>

        <form onSubmit={handleSubmit} className='checkout-form'>
            <div>
                <label>Name:</label>
                <input type='text' name='name' value={form.name} onChange={handleChange} required />
            </div>

            <div>
                <label>Address:</label>
                <textarea name='address' value={form.address} onChange={handleChange} required /> 
            </div>

            <div>
                <label>Payment Method:</label>
                <select name='payment' value={form.payment} onChange={handleChange}>
                    <option value='cod'>Cash on Delivery</option>
                    <option value='card'>Credit/Debit Card</option>
                    <option value='upi'>UPI</option>
                </select>
            </div>
            
            <button type='submit'>Place Order</button>
        </form>
    </div>
  )
}

export default CheckoutPage