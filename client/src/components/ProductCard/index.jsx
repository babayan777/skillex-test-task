import "./index.scss";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        className="product-card__image"
        src={`${product.imageUrl}?random=${product.id}`}
        alt={product.name}
      />

      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__meta">
          <span className="product-card__category">{product.category}</span>
          <span className="product-card__brand">{product.brand}</span>
        </div>
        <div className="product-card__footer">
          <span className="product-card__price">
            ${product.price.toFixed(2)}
          </span>

          <span className="star-rating">
            rating
            <span className="star-rating__value">{product.rating}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
