import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css";
export const Register = () => {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmedPassword, setConfirmedPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    if (password !== confirmedPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Registration failed");
      }

      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      <h2>Sign up</h2>
      <div className="register-input-group">
        <label className="register-label" htmlFor="username">
          Username
        </label>
        <input
          className="register-input"
          type="text"
          placeholder="Choose a username"
          name="username"
          id="username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          disabled={isLoading}
          required
        />
      </div>
      <div className="register-input-group">
        <label className="register-label" htmlFor="password">
          Password
        </label>
        <input
          className="register-input"
          type="password"
          placeholder="Create a password"
          name="password"
          id="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          disabled={isLoading}
          required
        />
      </div>
      <div className="register-input-group">
        <label className="register-label" htmlFor="confirmPassword">
          Confirm Password
        </label>
        <input
          className="register-input"
          type="password"
          placeholder="Confirm your password"
          name="confirmPassword"
          id="confirmPassword"
          value={confirmedPassword}
          onChange={e => setConfirmedPassword(e.target.value)}
          disabled={isLoading}
          required
        />
      </div>
      {error && <div className="register-error">{error}</div>}
      <button
        type="submit"
        className="register-submit-button"
        disabled={isLoading}
        onClick={handleSubmit}
      >
        Submit
      </button>
      <Link to="/login" className="register-login-button">
        Already have an account? Log in
      </Link>
    </div>
  );
};
