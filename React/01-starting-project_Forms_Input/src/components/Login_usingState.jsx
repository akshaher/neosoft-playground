import {useState} from 'react';

export default function Login() {

  const [enteredValue,  setEnteredValue] =useState(
    {
      email : '',
      password: '',
    });

    const [didEdit, setDidEdit]=useState({
      email:false,
      password: false
    })

    const isEmailValid= didEdit.email && !enteredValue.email.includes('@')

    function handleInputChange(identifier, value){
  event.preventDefault();
setEnteredValue((prevValue)=>({
  ...prevValue, [identifier] :value
}))

setDidEdit((prevEdit)=>({
  ...prevEdit, [identifier]: false
}))

}


function handleOnBlur(identifier){
  setDidEdit((prevEdit)=>
    ({
      ...prevEdit, [identifier]: true
    }))
}


  return (
    <form onSubmit={handleInputChange}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" value={enteredValue.email}  onChange={(event)=>handleInputChange('email', event.target.value)}
           onBlur={()=>{handleOnBlur('email')}}
           />
        </div>
        <div className="control-error">
        {isEmailValid && <p>Please enter valid mail ID</p>}  
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" value={enteredValue.password} onChange={(event)=>handleInputChange('password', event.target.value)}/>
        </div>
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button  className="button">Login</button>
      </p>
    </form>
  );
}


