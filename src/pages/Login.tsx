import { useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Login() {
  const { user, login } = useApp();
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (user) return <Navigate to="/" replace />;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    login(email);
  }

  return (
    <section className="auth-page">
      <div className="auth-panel">
        <Link to="/" className="auth-brand">Fav<span>Screen</span></Link>
        <p className="eyebrow">{isRegistering ? "START YOUR COLLECTION" : "WELCOME BACK"}</p>
        <h1>{isRegistering ? "Create your account" : "Login to FavScreen"}</h1>
        <p className="auth-intro">
          {isRegistering
            ? "Join free to save the movies and anime you love."
            : "Your next favourite is only a few clicks away."}
        </p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email address
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              autoComplete={isRegistering ? "new-password" : "current-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 6 characters"
              minLength={6}
              required
            />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="button button-primary auth-submit">
            {isRegistering ? "Create account" : "Login"}
          </button>
        </form>
        <p className="auth-toggle">
          {isRegistering ? "Already have an account?" : "New to FavScreen?"}
          <button type="button" onClick={() => setIsRegistering(!isRegistering)}>
            {isRegistering ? " Login" : " Register"}
          </button>
        </p>
        <p className="auth-demo-note">Demo account only. Your password is not stored.</p>
      </div>
    </section>
  );
}
