import { useState, useEffect } from "react";
import { Link } from "react-router";
import styles from "./CategoryMenu.module.css";
import { getCategories } from "../apiFacade";

export default function CategoryMenu() {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className={styles.dropdown} onMouseLeave={() => setOpen(false)}>
      <button className={styles.button} onClick={() => setOpen(!open)}>
        Categories
      </button>

      {open && (
        <div className={styles.card}>
          {error && <p>{error}</p>}
          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/category/${c.id}`}
              className={styles.link}
              onClick={() => setOpen(false)}
            >
              {c.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}