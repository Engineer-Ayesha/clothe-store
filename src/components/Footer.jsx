import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail, ArrowUpRight } from "lucide-react";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            CLOTHÉ<span>.</span>
          </Link>
          <p>
            Redefining everyday fashion with timeless pieces, thoughtful details
            and effortless style.
          </p>
          <div className="footer-socials">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Instagram />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <Facebook />
            </a>
            <a href="mailto:hello@clothe.com" aria-label="Email">
              <Mail />
            </a>
          </div>
        </div>
        <div className="footer-column">
          <h4>EXPLORE</h4>
          <Link to="/">Home</Link>
          <Link to="/men">Men</Link>
          <Link to="/women">Women</Link>
          <Link to="/kids">Kids</Link>
        </div>
        <div className="footer-column">
          <h4>HELP & SUPPORT</h4>
          <Link to="/cart">Shopping Bag</Link>
          <a href="mailto:hello@clothe.com">Customer Support</a>
          <a href="mailto:hello@clothe.com">FAQs</a>
        </div>
        <div className="footer-note">
          <span>OUR PHILOSOPHY</span>
          <h3>Less, but better.</h3>
          <p>Style that speaks without saying too much.</p>
          <Link to="/women">
            DISCOVER MORE <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 CLOTHÉ. ALL RIGHTS RESERVED.</p>
        <p>MADE FOR EVERY MOMENT.</p>
      </div>
    </footer>
  );
}
export default Footer;
