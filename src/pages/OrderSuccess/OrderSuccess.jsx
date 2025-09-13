import React from 'react'
import { Link } from 'react-router-dom'
import './OrderSuccess.css'

const OrderSuccess = () => {
  return (
    <div className='order'>
      <h2>🎉 Order Placed Successfully!</h2>
      <p>Thank you for shopping with us.</p>
      <Link to='/'>
        <button className="back-home-btn">Go Back to Home</button>
      </Link>
    </div>
  )
}

export default OrderSuccess
