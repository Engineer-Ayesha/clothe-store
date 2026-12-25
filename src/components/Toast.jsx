import React, { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";
import { useCart } from "../context/CartContext";
function Toast() {
  const { notification, setNotification } = useCart();
  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => {
      setNotification(null);
    }, 3000);
    return () => clearTimeout(timer);
  }, [notification, setNotification]);
  if (!notification) return null;
  const title =
    typeof notification === "string" ? "Notification" : notification.title;
  const message =
    typeof notification === "string" ? notification : notification.message;
  return (
    <div className="toast-notification">
      <div className="toast-icon">
        <CheckCircle2 size={22} />
      </div>
      <div className="toast-content">
        <h4>{title}</h4>
        <p>{message}</p>
      </div>
      <button
        className="toast-close"
        onClick={() => setNotification(null)}
        aria-label="Close notification"
      >
        <X size={17} />
      </button>
    </div>
  );
}
export default Toast;
