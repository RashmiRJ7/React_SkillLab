import React, { useState } from "react";
import './Home.css';

function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  return (
    <div className="container">
      <div className="form-container">
        <div className="form-toggle">
          <button className={isLogin ? 'active' : ""} onClick={() => setIsLogin(true)}>Login</button>
          <button className={!isLogin ? 'active' : ""} onClick={() => setIsLogin(false)}>SignUp</button>
        </div>

        { isLogin ? <>
        <div className="form">
          <h2>Login Form</h2>
          <input type="email" placeholder="Email"/>
          <input type="password" placeholder="Password"/>
          <a href="#">Forgot Password?</a>
          <button>Login</button>
          <p>Not a member?</p><a href="#">SignUp now</a>
        </div>
        </>:<>
        <div className="form">
            <h2>Signup</h2>
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <input type="password" placeholder="Confirm Password" required />
            <button type="submit">Signup</button>
            <p>Already have an account? Click Login</p>
          </div>
        </>}
        
      </div>
    </div>
  );
}

export default AuthForm;
