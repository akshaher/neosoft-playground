import React from 'react'
import {useState,useRef} from 'react';
import ResultModal from  './ResultModal.jsx';



function TimerChallenge({title, targetTime}) {
const timer=useRef();
const dialog=useRef();

    const [timeStarted, setTimerStarted]=useState(false)
    const [timerExpired, setTimerExpired]=useState(false);

function handleStart(){
timer.current= setTimeout(()=>{
    dialog.current.showModal();
  setTimerExpired(true)
}, targetTime *1000)

setTimerStarted(true);
}

function handleStop(){
    clearTimeout(timer.current);
}

  return (
    <section className="challenge">
     <h2>{title}</h2>

     <ResultModal ref={dialog} targetTime={targetTime} result="Lost"/>


     <p className="challenge-time">
        {targetTime} second{targetTime> 1 ? 's':''}
     </p>
     <p>
        <button onClick={timeStarted ? handleStop : handleStart}>{timeStarted ? 'Stop' : "Start"}Challenge</button>
     </p>
     <p className={timeStarted ? 'active' : undefined}>{timeStarted ? "Timer is Running.." : 'Timer is Inactive'}</p>
    </section>
  )
}

export default TimerChallenge