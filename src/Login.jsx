import { useState } from "react";
import "./Login.css";

export default function Login({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [show, setShow] = useState(false);

  function handleSubmit(e) {
    e.preventDefault(); 
    onLogin();
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-brand">
          <span className="login-logo">+</span>
          <div>
            <strong>Medora Health</strong>
            <p>Clinic workspace</p>
          </div>
        </div>

        <h1>{isSignup ? "Create account" : "Welcome back"}</h1>
        <p>{isSignup ? "Sign up" : "Log in"} to manage patients and appointments.</p>

        <label htmlFor="email">Email address</label>
        <input id="email" type="email" placeholder="you@example.com" required />

        <label htmlFor="password">Password</label>
        <div className="login-password">
          <input id="password" type={show ? "text" : "password"}
            placeholder="At least 6 characters" minLength={6} required />
          <button type="button" onClick={() => setShow(!show)}>
            {show ? "Hide" : "Show"}
          </button>
        </div>

        <button className="login-submit">{isSignup ? "Create account" : "Log in"}</button>

        <p className="login-center">
          {isSignup ? "Have an account? " : "New here? "}
          <button type="button" className="login-link" onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? "Log in" : "Create an account"}
          </button>
        </p>
        <p className="login-center"><small>Demo only. Please do not use a real password.</small></p>
      </form>
    </main>
  );
}