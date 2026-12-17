import { useState } from "react";
import { Link, useNavigate } from "react-router";
import styles from "./AuthPage.module.css";
import { login } from "../apiFacade";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    if (!email || !password) {
      setError("Please fill in both fields.");
      return;
    }
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className={styles.wrapper}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <label className={styles.label} htmlFor="email">Email</label>
        <input
          id="email"
          className={styles.input}
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <label className={styles.label} htmlFor="password">Password</label>
        <input
          id="password"
          className={styles.input}
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button className={styles.button} type="submit">Log in</button>

        {error && <p className={styles.error}>{error}</p>}

        <Link to="/signup" className={styles.smallLink}>Sign up</Link>
      </form>
    </div>
  );
}