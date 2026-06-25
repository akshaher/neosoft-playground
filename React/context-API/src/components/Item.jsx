import React from 'react'
import { useContext } from 'react';
import {CartContext} from '../context/CartContext.jsx';

export default function Item(props) {

    const Cart=useContext(CartContext);
    console.log(Cart);
    

  return (
    <>
     <h2>{props.name}</h2>
     <h4>{props.description}</h4>
     <h5>${props.price}</h5>
     <button onClick={()=>Cart.addItems([...Cart.items,{name:props.name, price:props.price}])}>Add To Cart</button>
    <hr />
    </>
  )
}
