import React from 'react'
import {useContext} from 'react';
import {CartContext} from '../context/CartContext.jsx';

export default function Cart() {
   
    const CartItemContext=useContext(CartContext);

    const Total=CartItemContext.items.reduce((a,b)=>a+ b.price,0);
  
    return (
    <>
     <h3>Total Product : {CartItemContext.items.length} </h3>
     {CartItemContext.items.map((product)=>
    <li>{product.name} - ${product.price}</li>
    )}    
    <h4>Total Bill : ${Total}</h4>
    </>
  )
}
