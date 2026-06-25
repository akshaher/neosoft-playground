import React from 'react';
import {Link, useNavigate} from 'react-router-dom' 

export default function Home() {
const navigate=useNavigate();

    function navigateHandler(){
     navigate("/products")
}

  return (
    <div><p>Hello Home</p>
    <p><Link to="/products">Go to Product Page</Link></p>
    <button onClick={navigateHandler}>GO to Product Page</button></div>
  )
}
