import styles from "./Logo.module.css";

export default function Logo() {
  return (
    <div className={styles.logo}>
      <span className={styles.flower}>❀</span>
      <span className={styles.word}>Kitchen</span>
      <span className={styles.ampersand}> & </span>
      <span className={styles.word}>Cloth</span>
      <span className={styles.flower}>❀</span>
    </div>
  );
}