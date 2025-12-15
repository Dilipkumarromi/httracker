import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const navigt = useNavigate();

  // input change handler
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // signup submit
  const handleSignup = (e) => {
    e.preventDefault();

    localStorage.setItem("user", JSON.stringify(formData));
    alert("Signup Successful ✅");
    setIsLogin(true);
  };

  // login submit
  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      storedUser.email === formData.email &&
      storedUser.password === formData.password
    ) {
      alert("Login Successful 🎉");
      navigt("/dashbord");
    } else {
      alert("Invalid Email or Password ❌");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="btn-group">
          <button onClick={() => setIsLogin(true)}>Login</button>
          <button onClick={() => setIsLogin(false)}>Signup</button>
        </div>

        {isLogin ? (
          <form onSubmit={handleLogin}>
            <h2>Login</h2>

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />

            <button type="submit">Submit</button>
          </form>
        ) : (
          <form onSubmit={handleSignup}>
            <h2>Signup</h2>

            <input
              type="text"
              name="username"
              placeholder="Username"
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />

            <button type="submit">Submit</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default LoginPage;
