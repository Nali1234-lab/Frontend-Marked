import { useState } from "react";
import { Link } from "react-router";
import styles from "./AuthPage.module.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    console.log("Login:", username);
  }

  return (
    <div className={styles.wrapper}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <label className={styles.label} htmlFor="username">Username/mail</label>
        <input
          id="username"
          className={styles.input}
          type="text"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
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

        <Link to="/signup" className={styles.smallLink}>Forgot password?</Link>
        <Link to="/signup" className={styles.smallLink}>Sign up</Link>
      </form>
    </div>
  );
}