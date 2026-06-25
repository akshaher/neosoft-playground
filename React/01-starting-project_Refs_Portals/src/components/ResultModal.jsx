import { createPortal } from "react-dom";

export default function ResultModal({ref,targetTime, result}){


    return createPortal(
      <dialog  ref={ref} className="result-modal" >
        <h2>Yor {result}</h2>
        <p>The target time was {targetTime} seconds.</p>
        <p>Youi stop the timer with X seconds Left.</p>
        <form method="dialog">
            <button>Close</button>
        </form>
      </dialog>,
      document.getElementById('modal')
    )}