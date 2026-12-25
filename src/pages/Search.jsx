import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import { getFashionProducts } from "../services/productsApi";
import localProducts from "../data/products.json";
function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    getFashionProducts()
      .then((data) => {
        const allProducts = [
          ...localProducts,
          ...data.men,
          ...data.women,
          ...data.kids,
        ];
        const results = allProducts.filter((product) =>
          product.name.toLowerCase().includes(query.toLowerCase()),
        );
        setProducts(results);
        setLoading(false);
      })
      .catch(() => {
        const results = localProducts.filter((product) =>
          product.name.toLowerCase().includes(query.toLowerCase()),
        );
        setProducts(results);
        setLoading(false);
      });
  }, [query]);
  return (
    <main className="search-page">
      <div className="search-page-heading">
        <span>CLOTHÉ COLLECTION</span>
        <h1>Search Results</h1>
        <p>
          Results for: <strong>{query || "All Products"}</strong>
        </p>
      </div>
      {loading ? (
        <p className="category-status">Searching products...</p>
      ) : products.length > 0 ? (
        <ProductGrid
          products={products}
          title="Matching Products"
          subtitle={`${products.length} products found.`}
        />
      ) : (
        <div className="search-empty">
          <h2>No Products Found</h2>
          <p>Try another product name or explore our collections.</p>
          <Link to="/">CONTINUE SHOPPING</Link>
        </div>
      )}
    </main>
  );
}
export default Search;
