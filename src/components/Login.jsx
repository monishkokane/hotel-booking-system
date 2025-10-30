import React from "react";
import Swal from "sweetalert2";
import { useState , useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./userContext";

//login form
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { user , setUser } = useContext(UserContext);

  const handleLogin = (e) => {
    e.preventDefault();
    //Gets users data
  const users = JSON.parse(localStorage.getItem("users")) || [];
  console.log(users);

  // find current user in users
  const foundUser = users.find(
    (u) => u.email === email && u.password === password
  );

  if (foundUser) {
    setUser(foundUser);
    localStorage.setItem("currentUser", JSON.stringify(foundUser));
      Swal.fire({
      icon: "success",
      title: `Login Successful For ${foundUser.email}`,
      text: "Welcome to Royal Hotel!",
      confirmButtonColor: "#a1744a",
    });
    navigate("/rooms");

  } else {
    Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please First Creat Your Account!",
        confirmButtonColor: "#a1744a",
      });
      navigate("/signup");
      return;

  }
   
    setEmail("");
    setPassword("");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p>Please log in to continue</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
               autoComplete="username"
               required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <p className="signup-text">
          Don’t have an account? <a href="/signup">Sign Up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
