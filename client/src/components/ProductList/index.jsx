import ProductCard from "../ProductCard";
import "./index.scss";

export default function ProductList({ products, loading }) {
  if (loading) {
    return (
      <div className="product-list product-list--loading">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="product-list__skeleton" />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="product-list__empty">
        <p>No products found matching your filters.</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
