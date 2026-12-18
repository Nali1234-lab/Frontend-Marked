import { Link, useLocation, useNavigate } from "react-router";
import styles from "./Navbar.module.css";
import CartIcon from "./CartIcon";
import Logo from "./Logo";
import CategoryMenu from "./CategoryMenu";
import { getUserEmail, logout } from "../apiFacade";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const email = getUserEmail();

  const pageTitles = {
    "/about": "About Us",
    "/shipping": "Shipping & Delivery",
    "/support": "Support",
    "/login": "Login",
    "/signup": "Sign up",
  };
  const pageTitle = pageTitles[location.pathname];

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className={styles.nav}>
      <div className={styles.leftSection}>
        {isHome && (
          <>
            <Link to="/cart"><CartIcon /></Link>
            <Link to="/" className={styles.link}>Sale</Link>
            <CategoryMenu />
          </>
        )}
      </div>

      <div className={styles.centerSection}>
        {isHome && (
          <Link to="/">
            <Logo />
          </Link>
        )}
        {pageTitle && <h1>{pageTitle}</h1>}
      </div>

      <div className={styles.rightSection}>
        {email ? (
          <button className={styles.avatar} onClick={handleLogout} title="Click to log out">
            {email[0].toUpperCase()}
          </button>
        ) : (
          isHome && (
            <>
              <Link to="/login" className={`${styles.authBtn} ${styles.loginBtn}`}>Log in</Link>
              <Link to="/signup" className={styles.authBtn}>Sign up</Link>
            </>
          )
        )}
        {isHome && (
          <input type="text" placeholder="search/" className={styles.searchBar} />
        )}
      </div>
    </nav>
  );
}