import React from 'react'
import './Products.css'
import {Link,Outlet} from 'react-router-dom'
function Products() {
  return (
    <>
    <div id='products'>
      <ul>
        <li><Link to="cakes">Cakes</Link></li>
        <li><Link to="cookies">Cookies</Link></li>
        <li><Link to="donut">Donut</Link></li>
        <li><Link to="pastries">Pastries</Link></li>
      </ul>
       <Outlet/>
    </div>
    </>
  )
}

export default Products
