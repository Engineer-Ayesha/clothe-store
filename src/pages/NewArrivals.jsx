import React, { useEffect, useState } from "react";
import ProductGrid from "../components/ProductGrid";
import { getFashionProducts } from "../services/productsApi";
function NewArrivals() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    getFashionProducts()
      .then((data) => {
        const collection = [...data.men, ...data.women, ...data.kids];
        setProducts(collection.slice(0, 12));
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load new arrivals. Please try again.");
        setLoading(false);
      });
  }, []);
  return (
    <main className="category-page">
      <div className="category-hero">
        <span>FRESH STYLES, TIMELESS FEEL</span>
        <h1>New Arrivals</h1>
        <p>Discover fresh styles selected for the CLOTHÉ collection.</p>
      </div>
      {loading ? (
        <p className="category-status">Loading new arrivals...</p>
      ) : error ? (
        <p className="category-status">{error}</p>
      ) : (
        <ProductGrid
          products={products}
          title="Just Arrived"
          subtitle={`${products.length} styles to discover.`}
        />
      )}
    </main>
  );
}
export default NewArrivals;
