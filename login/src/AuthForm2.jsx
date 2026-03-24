import React, { useState } from "react";
import "./App.css"; // your CSS file

function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="container">
      <div className="form-container">
        {/* Toggle Buttons */}
        <div className="form-toggle">
          <button className={isLogin ? "active" : ""} onClick={() => setIsLogin(true)}>Login</button>
          <button className={!isLogin ? "active" : ""} onClick={() => setIsLogin(false)}>Signup</button>
        </div>

        {/* Login Form */}
        {isLogin ? (
          <form className="form">
            <h2>Login</h2>
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />

            <a href="#">Forgot Password?</a>

            <button type="submit">Login</button>

            <p>Don't have an account? Click Signup</p>
          </form>
        ) : (
          /* Signup Form */
          <form className="form">
            <h2>Signup</h2>
            <input type="text" placeholder="Name" required />
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Signup</button>
            <p>Already have an account? Click Login</p>
          </form>
        )}
      </div>
    </div>
  );
}

export default AuthForm;
