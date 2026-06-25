import Player from "./component/Player";
import GameBoard from "./component/GameBoard";
import {useState} from 'react';
 
function App() {

  const[activePlayer,setActivePlayer]=useState("X");

  function handleSelectSquare(){
    setActivePlayer((currentActivePlayer)=> currentActivePlayer === "X" ? "O" : "X");
  }
  
  return (
    <>
      <main>
        <div id="game-container">
          <ol id="players" className="highlight-player">
            <Player name="Player 1" symbol="X" isActive={activePlayer === "X"}/>
            <Player name="Player 2" symbol="O" isActive={activePlayer === "O"} />
          </ol>
          <GameBoard  onSelectSquare={handleSelectSquare}  activePlayerSymbol={activePlayer}/>
        </div>
        LOg
      </main>
    </>
  );
}

export default App;
