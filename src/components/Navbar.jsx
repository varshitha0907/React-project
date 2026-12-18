
import {Link, useNavigate} from 'react-router-dom'
import './Navbar.css'
function Navbar({cart}) {
 const navigate=useNavigate();
  function submit(){
       let a=document.getElementById("value").value ;
       navigate(`/products?search=${a}`)
  }
  return (
    <> 
    <nav id='nav'>
        <ul className='ul'>
            <li><Link to="/home" className='link'>Home</Link></li>
            <li><Link to="/about" className='link'>About</Link></li>
            <li><Link to="/contact" className='link'>Contact</Link></li>
            <li><Link to="/products" className='link'>Products</Link></li>
            <li><Link to="/products/cart" className='link'>🛒 ({cart.reduce((total,x)=>total+(x.quantity || 1),0)})
</Link></li>
            <li><input type="text" placeholder='search' id='value' className='input'/></li>
            <li><button onClick={submit} className='btn'>search</button></li>
        </ul>
    </nav>
    </>
  )
}

export default Navbar
