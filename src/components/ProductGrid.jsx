import React, { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
function ProductGrid({ products, title, subtitle }) {
  const [sortBy, setSortBy] = useState("featured");
  const [category, setCategory] = useState("all");
  const categories = useMemo(() => {
    return [
      ...new Set((products || []).map((product) => product.category)),
    ].filter(Boolean);
  }, [products]);
  const filteredProducts = useMemo(() => {
    let result = [...(products || [])];
    if (category !== "all") {
      result = result.filter((product) => product.category === category);
    }
    switch (sortBy) {
      case "low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    return result;
  }, [products, category, sortBy]);
  const clearFilters = () => {
    setCategory("all");
    setSortBy("featured");
  };
  return (
    <section className="product-grid-section">
      <div className="product-grid-heading">
        <div>
          <span>CURATED FOR YOU</span>
          <h2>{title || "Our Collection"}</h2>
          <p>{subtitle || "Discover pieces made for your everyday style."}</p>
        </div>
      </div>
      <div className="product-toolbar">
        <span>{filteredProducts.length} PRODUCTS</span>
        <div className="product-filter-controls">
          {categories.length > 1 && (
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by category"
            >
              <option value="all">All Categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          )}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
          <button onClick={clearFilters}>Clear Filters</button>
        </div>
      </div>
      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="no-products">No products available.</p>
      )}
    </section>
  );
}
export default ProductGrid;
