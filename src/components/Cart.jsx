
import React from 'react'
import './Cart.css'

function Cart({cart,setCart}) {

  function increase(id) {
    setCart(cart.map((x)=>
      x.id === id ? {...x,quantity:(x.quantity || 1)+1} : x
    ))
  }

  function decrease(id) {
    setCart(cart.map((x)=>
      x.id === id && (x.quantity || 1)>1
      ? {...x,quantity:(x.quantity || 1)-1}
      : x
    ))
  }

  function remove(id) {
    setCart(cart.filter((x)=>x.id !== id))
  }

let grandTotal = cart.reduce((total,x)=>
    total + (Number(x.price) * (Number(x.quantity) || 1)),0
);
function payment() {
    alert("🎉 Payment Successful! Thank you for shopping with us.");

    setCart([]);
}
  return (
    <div className="cart-list">

      <h1>My Shopping Cart 🛒</h1>

      {cart.length === 0 ? (
        <h2>Your Cart is Empty!</h2>
      ) : (
        <>
          {cart.map((x)=>(
            <div className="cart" key={x.id}>

              <img src={x.image} alt={x.name}/>

              <div className="items">
                <h2>{x.name}</h2>
                <p>{x.category}</p>
                <h3>Price: ₹ {Number(x.price)}</h3>

                <div className="quantity">
                  <button onClick={()=>decrease(x.id)}>-</button>

                  <span>{x.quantity || 1}</span>

                  <button onClick={()=>increase(x.id)}>+</button>
                </div>

                <button
                  className="remove-btn"
                  onClick={()=>remove(x.id)}>
                  Remove Product
                </button>

              </div>

             <h3>
              Total: ₹ {Number(x.price) * (Number(x.quantity) || 1)}
             </h3>
            </div>
          ))}

          <div className="cart-total">
            <h2>Grand Total: ₹ {grandTotal}</h2>

          <button
    className="checkout-btn"
    onClick={payment}
    disabled={cart.length === 0}
>
    Proceed to Payment
</button>
          </div>
        </>
      )}

    </div>
  )
}

export default Cart
