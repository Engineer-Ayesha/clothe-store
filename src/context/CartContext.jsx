import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
const CartContext = createContext();
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("clothe-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [notification, setNotification] = useState(null);
  const notificationTimer = useRef(null);
  useEffect(() => {
    localStorage.setItem("clothe-cart", JSON.stringify(cartItems));
  }, [cartItems]);
  useEffect(() => {
    return () => clearTimeout(notificationTimer.current);
  }, []);
  const showNotification = (message) => {
    setNotification(message);
    clearTimeout(notificationTimer.current);
    notificationTimer.current = setTimeout(() => {
      setNotification(null);
    }, 3000);
  };
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
    setNotification({
      title: "Successfully Added!",
      message: `${product.name} has been added to your bag.`,
    });
    clearTimeout(notificationTimer.current);
    notificationTimer.current = setTimeout(() => {
      setNotification(null);
    }, 3000);
  };
  const removeFromCart = (productId) => {
    const removedItem = cartItems.find((item) => item.id === productId);
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId),
    );
    setNotification({
      title: "Successfully Removed!",
      message: `${removedItem?.name || "Product"} has been removed from your bag.`,
    });
    clearTimeout(notificationTimer.current);
    notificationTimer.current = setTimeout(() => {
      setNotification(null);
    }, 3000);
  };
  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item,
      ),
    );
  };
  const clearCart = (showMessage = true) => {
    setCartItems([]);
    if (showMessage) {
      showNotification("Your shopping bag has been cleared.");
    }
  };
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        notification,
        setNotification,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
