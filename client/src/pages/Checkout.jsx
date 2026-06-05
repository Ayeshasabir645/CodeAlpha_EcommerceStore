import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useContext(CartContext);
  const { token } = useContext(AuthContext);
  const navigate  = useNavigate();

  const [form, setForm] = useState({ fullName: "", address: "", city: "", cardNumber: "", expiry: "", cvv: "" });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    const required = ["fullName", "address", "city", "cardNumber", "expiry", "cvv"];
    if (required.some(k => !form[k])) { setError("Please fill in all fields"); return; }

    setLoading(true);
    setError(null);
    try {
      const items = cart.map(i => ({ product_id: i.id, quantity: i.quantity, price: i.price }));
      const res = await fetch("/api/orders/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");
      clearCart();
      navigate(`/orders/${data.orderId}?success=1`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const Field = ({ label, name, placeholder, type = "text" }) => (
    <div style={{ marginBottom: "1rem" }}>
      <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#374151" }}>{label}</label>
      <input type={type} name={name} placeholder={placeholder} value={form[name]} onChange={handleChange}
        style={{ width: "100%", padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
    </div>
  );

  return (
    <div style={{ maxWidth: 820, margin: "2rem auto", padding: "0 2rem", display: "grid", gridTemplateColumns: "1fr 300px", gap: "2rem" }}>
      {/* Left: form */}
      <div>
        <h1 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "1.5rem" }}>Checkout</h1>

        <div style={{ background: "#fff", border: "1px solid #ececec", borderRadius: 12, padding: "1.5rem", marginBottom: "1.25rem" }}>
          <h2 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "1rem" }}>Shipping details</h2>
          <Field label="Full name" name="fullName" placeholder="Ali Hassan" />
          <Field label="Address"   name="address"  placeholder="123 Main St" />
          <Field label="City"      name="city"     placeholder="Rawalpindi" />
        </div>

        <div style={{ background: "#fff", border: "1px solid #ececec", borderRadius: 12, padding: "1.5rem" }}>
          <h2 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "1rem" }}>Payment (demo)</h2>
          <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#92400e", marginBottom: "1rem" }}>
            This is a demo — no real payment is processed.
          </div>
          <Field label="Card number" name="cardNumber" placeholder="4242 4242 4242 4242" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <Field label="Expiry" name="expiry" placeholder="MM/YY" />
            <Field label="CVV"    name="cvv"    placeholder="123" />
          </div>
        </div>

        {error && <p style={{ color: "#dc2626", fontSize: 14, marginTop: "1rem" }}>{error}</p>}

        <button onClick={handleSubmit} disabled={loading} style={{
          width: "100%", marginTop: "1.5rem", padding: "14px", fontSize: 15, fontWeight: 600,
          background: loading ? "#6b7280" : "#1a1a2e", color: "#fff",
          border: "none", borderRadius: 10, cursor: loading ? "not-allowed" : "pointer"
        }}>
          {loading ? "Placing order…" : `Place order — $${cartTotal.toFixed(2)}`}
        </button>
      </div>

      {/* Right: order summary */}
      <div style={{ background: "#fff", border: "1px solid #ececec", borderRadius: 12, padding: "1.5rem", alignSelf: "start", position: "sticky", top: 80 }}>
        <h2 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "1rem" }}>Order summary</h2>
        {cart.map(item => (
          <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 8, color: "#374151" }}>
            <span style={{ flex: 1, marginRight: 8 }}>{item.name.substring(0, 20)}… ×{item.quantity}</span>
            <span style={{ fontWeight: 500 }}>${(parseFloat(item.price) * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div style={{ borderTop: "1px solid #e5e7eb", marginTop: "0.75rem", paddingTop: "0.75rem", display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
          <span>Total</span>
          <span>${cartTotal.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
