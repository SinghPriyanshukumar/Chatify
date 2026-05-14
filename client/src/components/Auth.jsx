import React, { useState } from "react";
import axios from "axios";
import { MessageSquare, Lock, Mail, User } from "lucide-react";
import "./Auth.css";

const Auth = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    const endpoint = isLogin
      ? "/api/auth/login"
      : "/api/auth/register";

    try {
      const { data } = await axios.post(
     `https://chatify-backend-nlxt.onrender.com${endpoint}`,
  formData
);

      localStorage.setItem("chatToken", data.token);

      onLogin(data);

    } catch (err) {
      console.log(err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Something went wrong"
      );
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card glass-panel">

        <div className="auth-header">
          <MessageSquare size={48} className="brand-icon" />

          <h2>
            {isLogin ? "Welcome Back" : "Create Account"}
          </h2>

          <p>
            {isLogin
              ? "Sign in to continue chatting"
              : "Get started with a free account"}
          </p>
        </div>

        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">

          {!isLogin && (
            <div className="input-group">
              <User className="input-icon" size={20} />

              <input
                type="text"
                name="username"
                placeholder="Username"
                required
                value={formData.username}
                onChange={handleChange}
              />
            </div>
          )}

          <div className="input-group">
            <Mail className="input-icon" size={20} />

            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <Lock className="input-icon" size={20} />

            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn-primary">
            {isLogin ? "Sign In" : "Sign Up"}
          </button>

        </form>

        <div className="auth-footer">
          <p>
            {isLogin
              ? "Don't have an account? "
              : "Already have an account? "}

            <span
              onClick={() => setIsLogin(!isLogin)}
              className="toggle-link"
            >
              {isLogin ? "Register here" : "Login here"}
            </span>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Auth;
