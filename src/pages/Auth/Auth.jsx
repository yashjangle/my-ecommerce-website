import React, { useState, useEffect } from "react";
import "./Auth.css";

const Auth = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [mode, setMode] = useState("login"); // login, signup, forgot

  // Persist login state
  useEffect(() => {
    const savedUser = localStorage.getItem("userEmail");
    if (savedUser) {
      setEmail(savedUser);
      setLoggedIn(true);
    }
  }, []);

  const login = () => {
    if (email && password) {
      localStorage.setItem("userEmail", email);
      setLoggedIn(true);
      setPassword("");
    } else {
      alert("Please enter email and password");
    }
  };

  const signup = () => {
    if (email && password) {
      alert(`Account created for ${email}`);
      localStorage.setItem("userEmail", email);
      setLoggedIn(true);
      setPassword("");
    } else {
      alert("Please enter email and password to signup");
    }
  };

  const forgotPassword = () => {
    if (email) {
      alert(`Password reset link sent to ${email}`);
    } else {
      alert("Please enter your email first");
    }
  };

  const logout = () => {
    localStorage.removeItem("userEmail");
    setLoggedIn(false);
    setEmail("");
    setPassword("");
    setMode("login");
  };

  const googleLogin = () => {
    alert("Google login clicked!");
  };

  return (
    <div className="auth-wrapper">
      {loggedIn ? (
        <div className="welcome-box">
          <h2>Welcome, {email.split("@")[0]} 👋</h2>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      ) : (
        <div className="auth-box">
          <h2 className="title">{mode === "login" ? "Login" : mode === "signup" ? "Signup" : "Forgot Password"}</h2>

          {mode !== "forgot" && (
            <>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div className="pass-container">
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="show-pass"
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass ? "Hide" : "Show"}
                </button>
              </div>
            </>
          )}

          {mode === "login" && <button className="login-btn" onClick={login}>Login</button>}
          {mode === "signup" && <button className="login-btn" onClick={signup}>Signup</button>}
          {mode === "forgot" && <button className="login-btn" onClick={forgotPassword}>Send Reset Link</button>}

          <div className="links">
            {mode === "login" && (
              <>
                <span className="forgot" onClick={() => setMode("forgot")}>Forgot Password?</span>
                <span className="signup" onClick={() => setMode("signup")}>Signup</span>
              </>
            )}
            {mode !== "login" && (
              <span className="signup" onClick={() => setMode("login")}>Back to Login</span>
            )}
          </div>

          <button className="google-btn" onClick={googleLogin}>
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/09/Google_icon.svg"
              alt="Google"
            />
            Login with Google
          </button>
        </div>
      )}
    </div>
  );
};

export default Auth;
