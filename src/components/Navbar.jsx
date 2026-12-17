import { Link, useLocation } from "react-router";
import styles from "./Navbar.module.css";
import CartIcon from "./CartIcon";
import Logo from "./Logo";

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";
const pageTitles = {
  "/about": "About Us",
  "/shipping": "Shipping & Delivery",
  "/support": "Support",
  "/login": "Login",
  "/signup": "Sign up"
};
 const pageTitle = pageTitles[location.pathname];
  return (
    <nav className={styles.nav}>
      {isHome && (
      <div className={styles.leftSection}>
        
        <Link to="/cart"><CartIcon /></Link>
        <Link to="/" className={styles.link}>Sale</Link>
        <Link to="/categories" className={styles.link}>Categories</Link>
       </div>
        )}

      <div className={styles.centerSection}>
        {isHome && (
          <Link to="/">
            <Logo />
          </Link>
        )}{pageTitle && <h1>{pageTitle}</h1>}
      </div>
      
     
       {isHome && (
      <div className={styles.rightSection}>
        <Link to="/login" className={`${styles.authBtn} ${styles.loginBtn}`}>Log in</Link>
        <Link to="/signup" className={styles.authBtn}>Sign up</Link>
        <input type="text" placeholder="search/" className={styles.searchBar} />
      </div>
    )}
    </nav>
  );
}