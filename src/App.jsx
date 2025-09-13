import { Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './components/Header/Header'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import Auth from './pages/Auth/Auth'
import ProductList from './pages/ProductList/ProductList'
import ProductDetails from './pages/ProductDetails/ProductDetails'
import CheckoutPage from './pages/CheckoutPage/CheckoutPage'
import OrderSuccess from './pages/OrderSuccess/OrderSuccess'
import Admin from './pages/Admin/Admin'
import Footer from './components/Footer/Footer'

function App() {
 

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/auth" element={<Auth />} />
        <Route path='/products' element={<ProductList/>} />
        <Route path='/product/:id' element={<ProductDetails />} />
        <Route path='/checkout' element={<CheckoutPage/>} />
         <Route path='/success' element={<OrderSuccess/>} />
         <Route path='/admin' element={<Admin/>} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
