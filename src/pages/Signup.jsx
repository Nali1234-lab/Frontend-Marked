import { useState } from "react";
import { Link, useNavigate } from "react-router";
import styles from "./AuthPage.module.css";
import { signup } from "../apiFacade";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    if (!name || !email || !password || !confirm) {
      setError("Please fill in all fields.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    try {
      await signup(name, email, password);
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className={styles.wrapper}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <label className={styles.label} htmlFor="name">Name</label>
        <input
          id="name"
          className={styles.input}
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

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

        <label className={styles.label} htmlFor="confirm">Confirm password</label>
        <input
          id="confirm"
          className={styles.input}
          type="password"
          value={confirm}
          onChange={(event) => setConfirm(event.target.value)}
        />

        <button className={styles.button} type="submit">Sign up</button>

        {error && <p className={styles.error}>{error}</p>}

        <Link to="/login" className={styles.smallLink}>Log in</Link>
      </form>
    </div>
  );
}