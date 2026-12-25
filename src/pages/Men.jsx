import React, { useEffect, useState } from "react";
import ProductGrid from "../components/ProductGrid";
import { getFashionProducts } from "../services/productsApi";
function Men() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    getFashionProducts()
      .then((data) => {
        setProducts(data.men.slice(0, 12));
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load men's collection. Please try again.");
        setLoading(false);
      });
  }, []);
  return (
    <main className="category-page">
      <div className="category-hero">
        <span>THE CLOTHÉ COLLECTION</span>
        <h1>Men's Collection</h1>
        <p>Timeless essentials designed for modern living.</p>
      </div>
      {loading ? (
        <p className="category-status">Loading men's collection...</p>
      ) : error ? (
        <p className="category-status">{error}</p>
      ) : (
        <ProductGrid
          products={products}
          title="Explore Men's Wear"
          subtitle={`${products.length} styles selected for you.`}
        />
      )}
    </main>
  );
}
export default Men;
