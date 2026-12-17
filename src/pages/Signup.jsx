import { useState } from "react";
import styles from "./AuthPage.module.css";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    console.log("Signup:", email);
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

        <label className={styles.label} htmlFor="confirm">Confirm password</label>
        <input
          id="confirm"
          className={styles.input}
          type="password"
          value={confirm}
          onChange={(event) => setConfirm(event.target.value)}
        />

        <button className={styles.button} type="submit">Sign up</button>
      </form>
    </div>
  );
}