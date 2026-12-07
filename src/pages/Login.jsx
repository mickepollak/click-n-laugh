import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  function handleLogin(event) {
    event.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (user) =>
        (user.username.toLowerCase() === username.toLowerCase() ||
          user.email.toLowerCase() === username.toLowerCase()) &&
        user.password === password,
    );

    if (user) {
      onLogin({
        username: user.username,
        email: user.email,
      });

      navigate("/");
    } else {
      setMessage("Incorrect username or password!");
    }
  }

  return (
    <div className="authPage">
      <h1>Login</h1>

      <form className="authForm" onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username or Email"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="authButton">
          Login
        </button>

        <p className="message">{message}</p>
      </form>

      <p>
        Don't have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
}

export default Login;
