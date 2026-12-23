export default function ProductCard({ product }) {
  return (
    <div>
      <img
        src={`/images/products/${product.id}.jpg`}
        alt={product.name}
        width="200"
        onError={(e) => (e.target.style.display = "none")}
      />
      <h3>{product.name}</h3>
      <p>{product.price} kr</p>
    </div>
  );
}