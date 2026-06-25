import Player from './components/Player.jsx';
import TimerChallenge from './components/TimerChallenge.jsx';
import {useState} from 'react';

function Counter({count, onChoose}){


  return (
  <>
   <h1>{count}</h1>
   <button onClick={onChoose}>Increment</button>
  </>)
}

function App() {

  const [count, setCount]=useState(0);
  
function handleIncrement(){
  setCount(count +1);
}

  return (
    <>
      <Player />
      <div id="challenges"></div>
      <TimerChallenge  title="Easy" targetTime={1}/>
      <TimerChallenge  title="Not Easy" targetTime={5}/>
      <TimerChallenge  title="Getting Tough" targetTime={10}/>
      <TimerChallenge  title="Pros ONly" targetTime={15}/>
      <Counter count={count} onChoose={handleIncrement}/>
      <Counter count={count} onChoose={handleIncrement}/>
        </>
  );
}

export default App;

