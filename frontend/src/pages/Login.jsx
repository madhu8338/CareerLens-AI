import { useState } from "react";

import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

import { LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {

  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {

    e.preventDefault();
    setError("");
    setLoading(true);

    try {

      await login(form);

      navigate("/dashboard");

    } catch (err) {

      setError(
        err.response?.status === 401
          ? "Login failed. Please check your credentials."
          : "Unable to login. Please check the backend."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-page">

      <div className="auth-card">

        <div className="auth-icon">
          <LogIn size={30} />
        </div>

        <h1>Welcome back</h1>

        <p>
          Login to continue your career journey.
        </p>

        {location.state?.registered && (
          <div className="success-message">
            Account created successfully. Please login.
          </div>
        )}

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <label htmlFor="email">
            Email Address
          </label>

          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />

          <label htmlFor="password">
            Password
          </label>

          <input
            id="password"
            type="password"
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />

          <button
            type="submit"
            className="primary-btn full-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="auth-bottom">
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>

      </div>

    </section>
  );
}