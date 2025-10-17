// App.js
import React, { useState } from 'react';
import Register from './components/Register'
import Login from './components/Login'
import './App.scss';

function FormValidate() {
  const [login,setLogin] = useState(true);
  function Render(){
    return login?<><Login /> <div className='question'><p>Doesn't have account? <span className="sign-up" onClick={()=>setLogin(false)}>Sign up </span></p></div> </>
    :<><Register /> <div className='question'><p>You already have an account? <span className="login" onClick={()=>setLogin(true)}>Login </span></p></div></>;
  }
  return (
    <div className='validate-wrapper'>
    {
      Render()
    }
    
   
    </div>
  )
}

export default FormValidate;
