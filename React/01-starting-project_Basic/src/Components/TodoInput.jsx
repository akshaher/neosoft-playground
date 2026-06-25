import React from 'react';
import {useState} from 'react';


export default function TodoInput({onAdd}) {
const [input,setInput]=useState("");


function handleAdd(){
    onAdd(input);
    setInput("");
}
  return (
    <>
    <input type="text" value={input} onChange={(e) => setInput(e.target.value)}  placeholder="Enter a new Todo..."/>
    <button onClick={handleAdd}>Add Todo</button>  
    </>
  )
}
