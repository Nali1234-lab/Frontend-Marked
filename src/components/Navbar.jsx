import { Link } from "react-router";
import styles from "./Navbar.module.css"; // Vi bruger CSS Modules (fra Uge 4 pensum)

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      {/* Logo / Forside link */}
      <div className={styles.logo}>
        <Link to="/" className={styles.logoText}>Kitchen & Cloth</Link>
      </div>

      {/* Menu links */}
      <div className={styles.links}>
        <Link to="/categories" className={styles.link}>Categories</Link>
        <Link to="/about" className={styles.link}>About</Link>
        <Link to="/support" className={styles.link}>Support</Link>
        <Link to="/shipping" className={styles.link}>Shipping</Link>
        <Link to="/login" className={styles.link}>Log in</Link>
        <Link to="/cart" className={styles.link}>Cart</Link>
      </div>
    </nav>
  );
}