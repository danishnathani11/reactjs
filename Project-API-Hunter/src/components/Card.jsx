
import './Card.css';

function Card({ product }) {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" />
        <div className="product-category">{product.category}</div>
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <div className="product-price">${product.price}</div>
          <div className="product-rating">
            <Star size={16} fill="currentColor" />
            <span>{product.rating.rate} ({product.rating.count})</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
