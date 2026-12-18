import React from 'react'
import {useParams, useSearchParams} from 'react-router-dom'
import Cakes from './data/Cakes.js';
import Cookies from './data/Cookies.js';
import Donut from './data/Donut.js';
import Pastries from './data/Pastries.js';
import './DisplayProducts.css'
function DisplayProducts({cart,setCart}) {
    const [searchparams]=useSearchParams();
    const val=searchparams.get('search');
    const {categoryname}=useParams();
    let data=[];
   if(categoryname=="cakes"){
    data=Cakes;
   }else if(categoryname=="cookies"){
    data=Cookies;
   }else if(categoryname=="donut"){
    data=Donut;
   }else if(categoryname=="pastries"){
    data=Pastries;
   }else{
    data=[...Cakes,...Cookies,...Donut,...Pastries];
   }
   if(val){
    data=data.filter((x)=>x.name.toLowerCase().includes(val.toLowerCase()));
   }
   function cartitems(i){
    
    let obj=data.find((n)=>n.id === Number(i));
    console.log("Selected Product:", obj);
   
    let exist=cart.some((o)=>o.id==obj.id);
    if(exist){
        alert("product already added");
    }else{
        alert("product added succesfully");
        setCart([...cart,{...obj,quantity:1}]);
    }
   }
   if(data.length==0){
    return(
        <h1>Product not found</h1>
    )
    
   }else{
  return (
  
    <div id="displayproducts">
    {
        data.map((x)=>(
            <div className="product-card" key={x.id}>
                
                <img src={x.image} alt={x.name}/>

                <div className="product-info">
                    <h2>{x.name}</h2>
                    <p>{x.category}</p>           
                    <h3>₹ {x.price}</h3>
                    <button onClick={()=>{cartitems(x.id)}}>Add to Cart</button>
                </div>

            </div>
        ))
    }
    </div>
  )
}
}

export default DisplayProducts
