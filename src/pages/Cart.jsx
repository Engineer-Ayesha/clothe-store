import React from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  return (
    <main className="cart-page">
      <div className="cart-heading">
        <span>YOUR SELECTION</span>
        <h1>Shopping Bag</h1>
        <p>Review your selected pieces before checkout.</p>
      </div>
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your bag is currently empty.</h2>
          <p>Discover something beautiful for your wardrobe.</p>
          <Link to="/" className="cart-shop-btn">
            CONTINUE SHOPPING <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-info">
                  <span>{item.category}</span>
                  <h3>{item.name}</h3>
                  <p>${item.price.toFixed(2)}</p>
                  <div className="quantity-control">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity === 1}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <div className="cart-item-actions">
                  <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <aside className="cart-summary">
            <span>ORDER SUMMARY</span>
            <h2>Order Total</h2>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <strong>${cartTotal.toFixed(2)}</strong>
            </div>
            <Link to="/checkout" className="checkout-btn">
              PROCEED TO CHECKOUT <ArrowRight size={16} />
            </Link>
            <Link to="/" className="continue-shopping">
              Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}
export default Cart;
