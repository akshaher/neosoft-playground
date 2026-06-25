import {useState,useRef} from 'react';

export default function Player() {
const PlayerName=useRef();

  const [name, setName]=useState(null);


  function handleName (){
    setName(PlayerName.current.value)
  }



  return (
    <section id="player">
      <h2>Welcome {name ?? 'unknown User'}</h2>
      <p>
        <input type="text"  ref={PlayerName}/>
        <button onClick={handleName}>Set Name</button>
      </p>
    </section>
  );
}
