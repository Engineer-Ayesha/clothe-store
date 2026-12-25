import React, { useEffect, useState } from "react";
import ProductGrid from "../components/ProductGrid";
import { getFashionProducts } from "../services/productsApi";
function Women() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    getFashionProducts()
      .then((data) => {
        setProducts(data.women.slice(0, 12));
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load women's collection. Please try again.");
        setLoading(false);
      });
  }, []);
  return (
    <main className="category-page">
      <div className="category-hero">
        <span>THE CLOTHÉ COLLECTION</span>
        <h1>Women's Collection</h1>
        <p>Elegant styles and timeless essentials for every occasion.</p>
      </div>
      {loading ? (
        <p className="category-status">Loading women's collection...</p>
      ) : error ? (
        <p className="category-status">{error}</p>
      ) : (
        <ProductGrid
          products={products}
          title="Explore Women's Wear"
          subtitle={`${products.length} styles selected for you.`}
        />
      )}
    </main>
  );
}
export default Women;
