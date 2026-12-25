import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";
import { getFashionProducts } from "../services/productsApi";
import localProducts from "../data/products.json";
function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const localProduct = localProducts.find((item) => String(item.id) === id);
    if (localProduct) {
      setProduct(localProduct);
      setLoading(false);
      return;
    }
    getFashionProducts()
      .then((data) => {
        const allProducts = [...data.men, ...data.women, ...data.kids];
        const foundProduct = allProducts.find((item) => String(item.id) === id);
        setProduct(foundProduct || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);
  if (loading) {
    return <p className="product-detail-status">Loading product...</p>;
  }
  if (!product) {
    return (
      <div className="product-detail-status">
        <h2>Product Not Found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }
  return (
    <main className="product-details-page">
      <Link to="/" className="product-back-link">
        <ArrowLeft size={17} /> Continue Shopping
      </Link>
      <section className="product-details-container">
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-details-info">
          <span className="product-details-label">CLOTHÉ COLLECTION</span>
          <h1>{product.name}</h1>
          <p className="product-details-category">
            {product.category} Clothing
          </p>
          <h2 className="product-details-price">
            ${Number(product.price).toFixed(2)}
          </h2>
          <div className="product-details-divider"></div>
          <p className="product-details-description">
            Discover effortless style with this carefully selected CLOTHÉ piece.
            Designed to bring comfort, elegance and timeless style to your
            wardrobe.
          </p>
          <button
            className="product-details-add"
            onClick={() => addToCart(product)}
          >
            <ShoppingBag size={18} />
            ADD TO BAG
          </button>
          <p className="product-details-note">
            A timeless addition to your wardrobe.
          </p>
        </div>
      </section>
    </main>
  );
}
export default ProductDetails;
