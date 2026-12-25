import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProductGrid from "../components/ProductGrid";
import products from "../data/products.json";
function Home() {
  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">THE NEW SEASON COLLECTION</span>
          <h1>
            Style is a way
            <br />
            to <span>express</span> yourself.
          </h1>
          <p>
            Discover timeless pieces and modern essentials designed to make
            every moment stylish.
          </p>
          <div className="hero-buttons">
            <Link to="/women" className="hero-btn primary-btn">
              SHOP COLLECTION <ArrowRight size={17} />
            </Link>
            <Link to="/men" className="hero-btn secondary-btn">
              EXPLORE MEN
            </Link>
          </div>
          <div className="hero-bottom-text">
            <span>TIMELESS DESIGN</span>
            <span>·</span>
            <span>EFFORTLESS STYLE</span>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="/images/banners/hero-banner.png"
            alt="CLOTHÉ fashion collection"
          />
          <div className="hero-image-label">
            <span>NEW COLLECTION</span>
            <h3>Wear Your Story.</h3>
          </div>
        </div>
      </section>
      <section className="home-intro">
        <span>WELCOME TO CLOTHÉ</span>
        <h2>Fashion that feels like you.</h2>
        <p>
          Thoughtfully selected styles for every mood, every moment and every
          version of you.
        </p>
      </section>
      <ProductGrid
        products={products}
        title="Featured Collection"
        subtitle="Explore our handpicked styles for every occasion."
      />
    </main>
  );
}
export default Home;
