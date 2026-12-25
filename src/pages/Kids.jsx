import React, { useEffect, useState } from "react";
import ProductGrid from "../components/ProductGrid";
import { getFashionProducts } from "../services/productsApi";
function Kids() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    getFashionProducts()
      .then((data) => {
        setProducts(data.kids.slice(0, 12));
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load kids' collection. Please try again.");
        setLoading(false);
      });
  }, []);
  return (
    <main className="category-page">
      <div className="category-hero">
        <span>THE CLOTHÉ COLLECTION</span>
        <h1>Kids' Collection</h1>
        <p>Comfortable, playful styles for little trendsetters.</p>
      </div>
      {loading ? (
        <p className="category-status">Loading kids' collection...</p>
      ) : error ? (
        <p className="category-status">{error}</p>
      ) : (
        <ProductGrid
          products={products}
          title="Explore Kids' Wear"
          subtitle={`${products.length} styles selected for you.`}
        />
      )}
    </main>
  );
}
export default Kids;
