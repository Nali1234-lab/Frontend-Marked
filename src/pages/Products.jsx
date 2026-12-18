import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { getProductsByCategory } from "../apiFacade";

export default function Products() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getProductsByCategory(id)
      .then((data) => {
        console.log(data);
        setProducts(data);
      })
      .catch((err) => setError(err.message));
  }, [id]);

  return (
    <div>
      {error && <p>{error}</p>}
      {products.length === 0 && !error && <p>No products in this category.</p>}
      {products.map((p) => (
        <p key={p.id}>{p.name}</p>
      ))}
    </div>
  );
}