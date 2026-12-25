import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, ArrowUpRight, Heart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const saved = isWishlisted(product.id);
  return (
    <div className="product-card">
      <div className="product-card-image">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} />
        </Link>
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <button
          className={`product-wishlist-btn ${saved ? "active" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          title={saved ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={19} fill={saved ? "currentColor" : "none"} />
        </button>
        <button
          className="product-add-btn"
          onClick={() => addToCart(product)}
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingCart size={17} />
        </button>
        <Link to={`/product/${product.id}`} className="product-quick-view">
          QUICK VIEW <ArrowUpRight size={15} />
        </Link>
      </div>
      <div className="product-card-info">
        <div>
          <h3>{product.name}</h3>
          <p>{product.category}</p>
        </div>
        <span className="product-price">${product.price}</span>
      </div>
    </div>
  );
}
export default ProductCard;
