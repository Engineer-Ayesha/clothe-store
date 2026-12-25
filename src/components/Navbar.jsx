import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, Search, ShoppingCart, UserRound, Heart } from "lucide-react";
import { useCart } from "../context/CartContext";
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    setSearchQuery("");
    setSearchOpen(false);
    setMenuOpen(false);
  };
  return (
    <>
      <div className="announcement-bar">
        FREE SHIPPING ON ORDERS OVER $100
        <span> | </span>
        DISCOVER THE NEW COLLECTION
      </div>
      <header className="navbar">
        <div className="navbar-container">
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
          <Link to="/" className="logo">
            CLOTHÉ<span>.</span>
            <small>THE ART OF DRESSING</small>
          </Link>
          <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
            <Link to="/" onClick={() => setMenuOpen(false)}>
              HOME
            </Link>
            <Link to="/men" onClick={() => setMenuOpen(false)}>
              MEN
            </Link>
            <Link to="/women" onClick={() => setMenuOpen(false)}>
              WOMEN
            </Link>
            <Link to="/kids" onClick={() => setMenuOpen(false)}>
              KIDS
            </Link>
            <Link to="/new-arrivals" onClick={() => setMenuOpen(false)}>
              NEW ARRIVALS
            </Link>
          </nav>
          <div className="nav-actions">
            <button
              className="nav-icon"
              aria-label="Search"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              {searchOpen ? <X /> : <Search />}
            </button>
            <Link
              to="/wishlist"
              className="nav-icon wishlist-nav-icon"
              aria-label="Wishlist"
            >
              <Heart />
            </Link>
            <Link
              to="/account"
              className="nav-icon account-icon"
              aria-label="Account"
            >
              <UserRound />
            </Link>
            <Link
              to="/cart"
              className="nav-icon cart-icon"
              aria-label="Shopping cart"
            >
              <ShoppingCart />
              <span className="cart-count">{cartCount}</span>
            </Link>
          </div>
        </div>
        {searchOpen && (
          <form className="navbar-search-form" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search clothing..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            <button type="submit">SEARCH</button>
          </form>
        )}
      </header>
    </>
  );
}
export default Navbar;
