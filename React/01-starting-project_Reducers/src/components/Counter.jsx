import React from 'react'
import { CounterContext } from '../context/CounterContext';
import {useContext} from 'react';

export default function Counter() {
 
    const countContext=useContext(CounterContext);


  return (
    <> 
    <button onClick={()=>countContext.setCount(countContext.count+1)}>Increment</button>
    <button onClick={()=>countContext.setCount(countContext.count-1)}>Decrement</button>
    <br></br>
</>
  )
}
