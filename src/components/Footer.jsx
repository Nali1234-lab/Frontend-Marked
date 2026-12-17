import { Link, useLocation } from "react-router";
import styles from "./Footer.module.css";

export default function Footer() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  if (!isHome) {
    return (
      <footer className={styles.footer}>
        <Link to="/" className={styles.link}>Back</Link>
      </footer>
    );
  }

  return (
    <footer className={styles.footer}>
      <Link to="/shipping" className={styles.link}>Shipping & delivery system</Link>
      <div className={styles.rightSection}>
        <Link to="/support" className={styles.link}>Support</Link>
        <Link to="/about" className={styles.link}>About us</Link>
      </div>
    </footer>
  );
}