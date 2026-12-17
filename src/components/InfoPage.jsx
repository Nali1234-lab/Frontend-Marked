import { Link } from "react-router";
import styles from "./InfoPage.module.css";

export default function InfoPage({ title, subtitle, children }) {
  return (
    <div> 
      <div className={styles.container}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        
        <div className={styles.content}>
          {children}
        </div>
      </div>
    </div>
  );
}