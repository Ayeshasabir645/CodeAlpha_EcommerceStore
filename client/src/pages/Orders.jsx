import { useState, useEffect, useContext } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

// ── Order History page ────────────────────────────────────────────────────────
export function OrderHistory() {
  const { token } = useContext(AuthContext);
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("/api/orders", { headers: { Authorization: `Bearer ${token}` } });
        setOrders(await res.json());
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [token]);

  if (loading) return <div style={{ padding: "3rem", textAlign: "center" }}>Loading orders…</div>;

  return (
    <div style={{ maxWidth: 760, margin: "2rem auto", padding: "0 2rem" }}>
      <h1 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "1.5rem" }}>My orders</h1>

      {orders.length === 0 ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "#6b7280" }}>
          <p>No orders yet.</p>
          <Link to="/" style={{ color: "#1a1a2e", fontWeight: 600 }}>Start shopping</Link>
        </div>
      ) : (
        orders.map(order => (
          <div key={order.id} style={{
            background: "#fff", border: "1px solid #ececec", borderRadius: 12,
            padding: "1.25rem", marginBottom: 12
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <div>
                <span style={{ fontWeight: 700, fontSize: 15 }}>Order #{order.id}</span>
                <span style={{ fontSize: 13, color: "#6b7280", marginLeft: 12 }}>
                  {new Date(order.created_at).toLocaleDateString()}
                </span>
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{
                  background: order.status === "pending" ? "#fef9c3" : "#dcfce7",
                  color: order.status === "pending" ? "#854d0e" : "#166534",
                  fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 20
                }}>{order.status}</span>
                <span style={{ fontWeight: 700, fontSize: 15 }}>${parseFloat(order.total).toFixed(2)}</span>
              </div>
            </div>
            <div style={{ fontSize: 13, color: "#374151" }}>
              {order.items?.map(i => `${i.name} ×${i.quantity}`).join(", ")}
            </div>
            <Link to={`/orders/${order.id}`} style={{ display: "inline-block", marginTop: 10, fontSize: 13, color: "#1a1a2e", fontWeight: 500 }}>
              View details →
            </Link>
          </div>
        ))
      )}
    </div>
  );
}

// ── Single Order page ─────────────────────────────────────────────────────────
export function OrderDetail() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const justOrdered = searchParams.get("success") === "1";

  const { token } = useContext(AuthContext);
  const [order,   setOrder]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await fetch(`/api/orders/${id}`, { headers: { Authorization: `Bearer ${token}` } });
        setOrder(await res.json());
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id, token]);

  if (loading) return <div style={{ padding: "3rem", textAlign: "center" }}>Loading…</div>;
  if (!order)  return <div style={{ padding: "3rem", textAlign: "center" }}>Order not found.</div>;

  return (
    <div style={{ maxWidth: 680, margin: "2rem auto", padding: "0 2rem" }}>
      {justOrdered && (
        <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 10, padding: "1rem 1.25rem", marginBottom: "1.5rem", color: "#166534" }}>
          <strong>Order placed successfully!</strong> Thank you for your purchase.
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h1 style={{ fontSize: "1.4rem", fontWeight: 700 }}>Order #{order.id}</h1>
        <span style={{
          background: "#fef9c3", color: "#854d0e",
          fontSize: 13, fontWeight: 600, padding: "4px 12px", borderRadius: 20
        }}>{order.status}</span>
      </div>

      <div style={{ background: "#fff", border: "1px solid #ececec", borderRadius: 12, overflow: "hidden", marginBottom: "1.25rem" }}>
        {order.items?.map((item, i) => (
          <div key={i} style={{
            display: "flex", gap: "1rem", alignItems: "center", padding: "1rem",
            borderBottom: i < order.items.length - 1 ? "1px solid #f3f4f6" : "none"
          }}>
            <img src={item.image_url} alt={item.name}
              style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 8, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, fontSize: 14 }}>{item.name}</p>
              <p style={{ fontSize: 13, color: "#6b7280" }}>Qty: {item.quantity}</p>
            </div>
            <p style={{ fontWeight: 600 }}>${(parseFloat(item.price) * item.quantity).toFixed(2)}</p>
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", border: "1px solid #ececec", borderRadius: 12, padding: "1.25rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 14, color: "#374151" }}>
          <span>Subtotal</span><span>${parseFloat(order.total).toFixed(2)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 14, color: "#374151" }}>
          <span>Shipping</span><span style={{ color: "#16a34a" }}>Free</span>
        </div>
        <div style={{ borderTop: "1px solid #e5e7eb", paddingTop: "0.75rem", marginTop: "0.5rem", display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 16 }}>
          <span>Total</span><span>${parseFloat(order.total).toFixed(2)}</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: "1.5rem" }}>
        <Link to="/orders"><button style={{ padding: "10px 20px", background: "transparent", border: "1px solid #d1d5db", borderRadius: 8, cursor: "pointer", fontSize: 14 }}>← All orders</button></Link>
        <Link to="/"><button style={{ padding: "10px 20px", background: "#1a1a2e", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14 }}>Continue shopping</button></Link>
      </div>
    </div>
  );
}
