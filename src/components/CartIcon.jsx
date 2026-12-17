import cartIcon from "../assets/CartIcon.svg";
import styles from "./CartIcon.module.css";

export default function CartIcon() {
  return <img src={cartIcon} alt="Cart" className={styles.icon} />;
}