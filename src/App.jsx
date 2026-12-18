import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from "./components/Navbar"
import Home from './components/Home'
import Products from './components/Products'
import Contact from './components/Contact'
import About from './components/About'
import ErrorPage from './components/ErrorPage'
import Footer from './components/Footer'
import DisplayProducts from './components/DisplayProducts'
import { useState,useEffect } from 'react'
import Cart from './components/Cart'
import { ErrorBoundary } from 'react-error-boundary'
import FallBackComponent from './components/FallBackComponent'
function App() {
  const[cart,setCart]=useState(()=>{
    return JSON.parse(localStorage.getItem('cart')) || [];
  });
  useEffect(()=>{
    localStorage.setItem('cart',JSON.stringify(cart));
  },[cart])
   return (
    <> 
     <BrowserRouter>
     <Navbar cart={cart}/>
    
     <Routes>
      <Route path='/home' element={<><Home/><Footer/></>}/>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<><Contact/><Footer/></>}/>
      <Route path='/products' element={<Products/>}>
      
      <Route index element={<ErrorBoundary fallback={<FallBackComponent/>}><DisplayProducts cart={cart} setCart={setCart}/></ErrorBoundary>}/>
      <Route path=':categoryname' element={<ErrorBoundary fallback={<FallBackComponent/>}><DisplayProducts cart={cart} setCart={setCart}/></ErrorBoundary>}/>

      </Route>
      <Route path='/products/cart' element={<Cart cart={cart} setCart={setCart}/>}/>
      <Route path='*' element={<ErrorPage/>}/>
      </Routes>
     </BrowserRouter> 
    </>
  )
}

export default App
