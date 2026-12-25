import React from "react";
import { Link } from "react-router-dom";
import { Heart, Trash2 } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useWishlist } from "../context/WishlistContext";
function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  return (
    <main className="wishlist-page">
      <div className="wishlist-heading">
        <span>YOUR PERSONAL COLLECTION</span>
        <h1>My Wishlist</h1>
        <p>Your favourite styles, all in one place.</p>
      </div>
      {wishlist.length === 0 ? (
        <div className="wishlist-empty">
          <Heart size={45} strokeWidth={1.2} />
          <h2>Your Wishlist is Empty</h2>
          <p>
            Save your favourite pieces here and find them whenever you want.
          </p>
          <Link to="/" className="wishlist-shop-btn">
            EXPLORE COLLECTION
          </Link>
        </div>
      ) : (
        <section className="wishlist-products">
          <div className="wishlist-top">
            <p>{wishlist.length} saved products</p>
          </div>
          <div className="product-grid">
            {wishlist.map((product) => (
              <div className="wishlist-product" key={product.id}>
                <ProductCard product={product} />
                <button
                  className="wishlist-remove"
                  onClick={() => removeFromWishlist(product.id)}
                >
                  <Trash2 size={15} />
                  REMOVE FROM WISHLIST
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
export default Wishlist;
