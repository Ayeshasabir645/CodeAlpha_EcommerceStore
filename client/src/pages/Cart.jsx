import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

export default function Cart() {
  const { cart, cartTotal, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  if (cart.length === 0) return (
    <div style={{ maxWidth: 600, margin: "4rem auto", textAlign: "center", padding: "0 2rem" }}>
      <div style={{ fontSize: 64, marginBottom: "1rem" }}>🛒</div>
      <h2 style={{ color: "#111", marginBottom: "0.5rem" }}>Your cart is empty</h2>
      <p style={{ color: "#6b7280", marginBottom: "2rem" }}>Add some products and come back!</p>
      <Link to="/">
        <button style={{ background: "#1a1a2e", color: "#fff", border: "none", padding: "12px 28px", borderRadius: 8, cursor: "pointer", fontSize: 14 }}>
          Browse products
        </button>
      </Link>
    </div>
  );

  return (
    <div style={{ maxWidth: 900, margin: "2rem auto", padding: "0 2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>Your cart ({cart.length} items)</h1>
        <button onClick={clearCart} style={{ background: "transparent", border: "1px solid #e5e7eb", color: "#6b7280", padding: "6px 14px", borderRadius: 8, cursor: "pointer", fontSize: 13 }}>
          Clear cart
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "2rem", alignItems: "start" }}>
        {/* Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {cart.map(item => (
            <div key={item.id} style={{
              background: "#fff", border: "1px solid #ececec", borderRadius: 12,
              padding: "1rem", display: "flex", gap: "1rem", alignItems: "center"
            }}>
              <img src={item.image_url} alt={item.name}
                style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 8, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <Link to={`/products/${item.id}`} style={{ textDecoration: "none", color: "#111", fontWeight: 600, fontSize: 14 }}>
                  {item.name}
                </Link>
                <p style={{ color: "#6b7280", fontSize: 13, marginTop: 4 }}>{item.category}</p>
                <p style={{ fontWeight: 700, color: "#1a1a2e", marginTop: 6 }}>
                  ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ display: "flex", alignItems: "center", border: "1px solid #e5e7eb", borderRadius: 8, overflow: "hidden" }}>
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    style={{ padding: "6px 12px", background: "#f9fafb", border: "none", cursor: "pointer" }}>−</button>
                  <span style={{ padding: "6px 12px", fontWeight: 600, fontSize: 14 }}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    style={{ padding: "6px 12px", background: "#f9fafb", border: "none", cursor: "pointer" }}>+</button>
                </div>
                <button onClick={() => removeFromCart(item.id)}
                  style={{ background: "transparent", border: "none", color: "#ef4444", cursor: "pointer", fontSize: 18, padding: "4px 8px" }}>✕</button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={{ background: "#fff", border: "1px solid #ececec", borderRadius: 12, padding: "1.5rem", position: "sticky", top: 80 }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem" }}>Order summary</h2>
          <div style={{ borderTop: "1px solid #f3f4f6", paddingTop: "1rem" }}>
            {cart.map(item => (
              <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 8, color: "#374151" }}>
                <span>{item.name.substring(0, 24)}… ×{item.quantity}</span>
                <span>${(parseFloat(item.price) * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid #e5e7eb", paddingTop: "1rem", marginTop: "0.5rem", display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "1.1rem" }}>
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <button
            onClick={() => user ? navigate("/checkout") : navigate("/login")}
            style={{
              width: "100%", marginTop: "1.25rem", padding: "13px",
              background: "#1a1a2e", color: "#fff", border: "none",
              borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer"
            }}>
            {user ? "Proceed to checkout" : "Login to checkout"}
          </button>
          <Link to="/">
            <button style={{
              width: "100%", marginTop: 10, padding: "11px",
              background: "transparent", color: "#1a1a2e", border: "1.5px solid #1a1a2e",
              borderRadius: 10, fontSize: 14, cursor: "pointer"
            }}>Continue shopping</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
