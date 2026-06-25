
import {useRef, useState} from 'react';

export default function Login() {
  const  email=useRef();
   const password=useRef();

   const [emailIsInvalid, setEmailIsInvalid] = useState(false);

  function handleInputValue(event){

    event.preventDefault();
   const emailValue=email.current.value;
   const passwordValue=password.current.value;
   console.log(emailValue, passwordValue);

   const emailIsValid= emailValue.includes('@');

   if(!emailIsValid){
    setEmailIsInvalid(true);
    return;
   }

   setEmailIsInvalid(false)  

  }

  return (
    <form onSubmit={handleInputValue}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" ref={email}/>
        <div className="control-error">
          {emailIsInvalid && <p>Please Enter valid email id.</p>}
        </div>
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" ref={password}/>
        </div>
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button  className="button">Login</button>
      </p>
    </form>
  );
}


