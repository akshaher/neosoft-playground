import {useState} from 'react';

export default function Player ({name,symbol,isActive}){
const [initialValue, setInitialValue]=useState(name)
const [isEditing, setEditing]=useState(false);


let playerName= <span className="player-name">{initialValue}</span> // This is the variable we can use as JSX code
let buttonText="edit";

function handlePlayerName(event){
    setInitialValue(event.target.value)
}

if(isEditing){
    playerName= <input type="text" required value={initialValue} onChange={handlePlayerName}/>
    buttonText='Save';
}
    return (
        <>
        <li className={isActive ? 'active' : undefined}>
              <span className="player">
               {playerName}               
                <span className="player-symbol">{symbol}</span>
              </span>

              <button onClick={()=>{setEditing(!isEditing)}}>
                {isEditing ? 'Save' : 'Edit'}
              </button>
            </li>
        </>
    )
}