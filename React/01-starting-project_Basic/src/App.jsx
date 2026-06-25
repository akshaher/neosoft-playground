const myArr = ["Fundamental", "core", "Advanced"];


import CoreConcepts from "./Components/CoreConcepts";
import Example from "./Components/Example";
import {useState} from "react";
import TodoInput from "./Components/TodoInput";
import TodoList from  "./Components/TodoList";
import Timer from "./Components/Timer";

function getRandomElement(max) {
  return Math.floor(Math.random() * (max + 1));
}

function Header({WrapperElement="header",name="React Demo"}) {
  return (
    <WrapperElement>
      <img src="src/assets/react-core-concepts.png" alt="Stylized atom" />
      <h1>{name}</h1>
      <p>
        {myArr[getRandomElement(myArr.length - 1)]} React concepts you will need
        for almost any app you are going to build!
      </p>
    </WrapperElement>
  );
}

function CelsiusInput({temperature, onChange}){
  return(
  <>
  <label>Celsius</label>
  <input type="number"  value={temperature} onChange={(e)=> onChange(e.target.value)} />
  </>)
}



function FahrenheitInput({temperature, onChange}){
  return(
  <>
  <label>Fahrenheit</label>
  <input  type="number"  value={temperature} onChange={(e)=> onChange(e.target.value)} />
  </>)
}


function App() {
  
  const [temperature,setTemperature]=useState('');
  const [scale, setScale]=useState('c');

  const[todos,setTodos]=useState([]);


  function addTodo(text){
    setTodos([...todos,text]);
  }

  function deleteTodo(id){
     setTodos(todos.filter((t)=> t !== id));
  }



  function handleCelsiusChange(value){
    setTemperature(value);
    setScale('c');
  }

  function handleFahrenheitChange(value){
    setTemperature(value);
    setScale('f');
  }


  function toCelsius(f){
  return ((f-32)*5) /9;
  }

  function toFahrenheit(c){
    return (c*9) /5 +32;
  }


  const celsius = scale === 'f'? toCelsius(temperature): temperature;
  const fahrenheit =scale === 'c'? toFahrenheit(temperature):temperature;

  return (
    <div>
      <Header />
      <CoreConcepts/>
      <Example/>
      {/* <CelsiusInput temperature={celsius} onChange={handleCelsiusChange}/>
      <FahrenheitInput temperature={fahrenheit} onChange={handleFahrenheitChange}/> */}

      <TodoInput  onAdd={addTodo}/>
      <TodoList todos={todos} onDelete={deleteTodo}/>

      <Timer/>

    </div>
  );
}

export default App;
