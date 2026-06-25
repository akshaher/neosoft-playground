import React from 'react'
import {useState} from 'react';
import {useRef} from 'react';

export default function Timer() {
const [count, setCount]=useState(60);

const timer=useRef(null);

function handleStartTimer(){
timer.current=setInterval(()=>{
    setCount((prevCount)=> prevCount - 1 );
},1000)
}

function handleStopTimer(){
clearTimeout(timer.current);
}

  return (
    <>
    <hr />
    <h1>Timer: {count} Seconds</h1>
    <button onClick={handleStartTimer}>Start</button>
    <button onClick={handleStopTimer}>Stop</button>
    </>
  )
}
