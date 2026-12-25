import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, LockKeyhole, CheckCircle2 } from "lucide-react";
import { useCart } from "../context/CartContext";
function Checkout() {
  const { cartItems, cartTotal, clearCart, setNotification } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart(false);
    setNotification({
      title: "Order Placed Successfully!",
      message:
        "Your order has been confirmed. Thank you for shopping with CLOTHÉ.",
    });
    setOrderPlaced(true);
  };
  if (orderPlaced) {
    return (
      <main className="order-success">
        <CheckCircle2 size={55} />
        <span>ORDER CONFIRMED</span>
        <h1>Thank You for Shopping!</h1>
        <p>
          Your order has been placed successfully. We appreciate your trust in
          CLOTHÉ.
        </p>
        <Link to="/" className="order-home-btn">
          CONTINUE SHOPPING
        </Link>
      </main>
    );
  }
  if (cartItems.length === 0) {
    return (
      <main className="checkout-empty">
        <h2>Your shopping bag is empty.</h2>
        <Link to="/">Continue Shopping</Link>
      </main>
    );
  }
  return (
    <main className="checkout-page">
      <div className="checkout-heading">
        <span>ALMOST YOURS</span>
        <h1>Checkout</h1>
        <p>Complete your details to continue with your order.</p>
      </div>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="checkout-section-heading">
            <span>01</span>
            <h2>Contact Information</h2>
          </div>
          <div className="checkout-input-group">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          <div className="checkout-section-heading">
            <span>02</span>
            <h2>Delivery Address</h2>
          </div>
          <div className="checkout-input-group">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="address"
              placeholder="Street Address"
              value={formData.address}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="postalCode"
              placeholder="Postal Code"
              value={formData.postalCode}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="place-order-btn">
            PLACE ORDER <LockKeyhole size={16} />
          </button>
        </form>
        <aside className="checkout-summary">
          <span>YOUR ORDER</span>
          <h2>Order Summary</h2>
          {cartItems.map((item) => (
            <div className="checkout-product" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>Qty: {item.quantity}</p>
              </div>
              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </div>
          ))}
          <div className="checkout-total">
            <span>Total</span>
            <strong>${cartTotal.toFixed(2)}</strong>
          </div>
        </aside>
      </div>
      <Link to="/cart" className="back-to-cart">
        <ArrowLeft size={15} /> Back to Shopping Bag
      </Link>
    </main>
  );
}
export default Checkout;
