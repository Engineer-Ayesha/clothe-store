import React, { useState } from "react";
import { Link } from "react-router-dom";
function Account() {
  const [isLogin, setIsLogin] = useState(true);
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("clothe-account"));
    } catch {
      return null;
    }
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = (formData.get("name") || "").toString().trim();
    const email = (formData.get("email") || "").toString().trim().toLowerCase();
    const password = (formData.get("password") || "").toString();
    if (!email || !password) {
      setMessage("Please enter your email and password.");
      return;
    }
    if (!isLogin) {
      if (!name) {
        setMessage("Please enter your full name.");
        return;
      }
      const account = { name, email };
      localStorage.setItem("clothe-account", JSON.stringify(account));
      setUser(account);
      setMessage("Account created successfully!");
      form.reset();
      return;
    }
    const savedAccount = JSON.parse(
      localStorage.getItem("clothe-account") || "null",
    );
    if (!savedAccount || savedAccount.email !== email) {
      setMessage("Account not found. Please create an account first.");
      return;
    }
    setUser(savedAccount);
    setMessage("Welcome back! Login successful.");
    form.reset();
  };
  const handleLogout = () => {
    setUser(null);
    setMessage("You have been logged out.");
  };
  if (user) {
    return (
      <main className="account-page">
        <div className="account-container">
          <span className="account-label">WELCOME TO CLOTHÉ</span>
          <h1>Hello, {user.name || "Customer"}!</h1>
          <p>{user.email}</p>
          <p className="account-message">{message || "You are signed in."}</p>
          <button className="account-logout" onClick={handleLogout}>
            SIGN OUT
          </button>
          <Link to="/" className="account-back">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }
  return (
    <main className="account-page">
      <div className="account-container">
        <span className="account-label">WELCOME TO CLOTHÉ</span>
        <h1>{isLogin ? "Welcome Back" : "Create Account"}</h1>
        <p>
          {isLogin
            ? "Sign in to continue your shopping journey."
            : "Join CLOTHÉ and discover your personal style."}
        </p>
        <form onSubmit={handleSubmit} className="account-form">
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              minLength="2"
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            minLength="6"
          />
          <button type="submit">
            {isLogin ? "SIGN IN" : "CREATE ACCOUNT"}
          </button>
        </form>
        {message && <p className="account-message">{message}</p>}
        <div className="account-switch">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
            }}
          >
            {isLogin ? "Create Account" : "Sign In"}
          </button>
        </div>
        <Link to="/" className="account-back">
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}
export default Account;
