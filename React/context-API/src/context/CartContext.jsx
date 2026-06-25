import {createContext,useState} from 'react';



export const CartContext=createContext([]);

export const CartProvider=(props)=>{
    const [items, addItems]=useState([]);
    
    return (

        <CartContext.Provider value={{items, addItems}}>
            {props.children}
        </CartContext.Provider>
    )
}
