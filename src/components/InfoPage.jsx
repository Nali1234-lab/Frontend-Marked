import { Link } from "react-router";
import styles from "./InfoPage.module.css";

export default function InfoPage({ title, subtitle, children }) {
  return (
    // Sætter den globale baggrundsklasse her
    <div className="page-background">
      
      <div className={styles.container}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        
        <div className={styles.content}>
          {children}
        </div>
        
        <Link to="/" className={styles.backLink}>
          Back
        </Link>
      </div>

    </div>
  );
}