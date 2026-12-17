import styles from "./InfoPage.module.css";

export default function InfoPage({ content }) {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{content.title}</h1>
      {content.subtitle && <p className={styles.subtitle}>{content.subtitle}</p>}

      <div className={styles.content}>
        {content.sections.map((section) => (
          <div key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}