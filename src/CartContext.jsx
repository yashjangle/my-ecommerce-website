import React, { createContext, useState, useEffect } from 'react'
import { allData } from './data/data'

export const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });
    const [products, setProducts] = useState(allData.products)

 useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

const addToCart = (product) => {
    setCart([...cart, product])
}

const removeFromCart = (index) => {
    const updatedCart = [...cart]
    updatedCart.splice(index, 1)
    setCart(updatedCart)
}

const addProduct = (product) => {
    setProducts([...products, {...product, id: products.length + 1}])
}

const clearCart = () => {
        setCart([]);
    };

return(
    <CartContext.Provider value={{ cart, products, addToCart, removeFromCart, addProduct, clearCart}}>
      {children}
    </CartContext.Provider>
)
}