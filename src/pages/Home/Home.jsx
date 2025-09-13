import React from 'react'
import './Home.css'
import ProductCard from '../../components/ProductCard/ProductCard'
import { allData } from '../../data/data'



const Home = () => {
  return (
    <div className='home'>
        <h2>Our Products</h2>
        <div className='product-grid'>
          {allData.products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
    </div>
  )
}

export default Home