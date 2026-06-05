import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [product,  setProduct]  = useState(null);
  const [loading,  setLoading]  = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added,    setAdded]    = useState(false);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetch_ = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) throw new Error("Not found");
        setProduct(await res.json());
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetch_();
  }, [id]);

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  if (loading) return <div style={{ padding: "4rem", textAlign: "center" }}>Loading…</div>;
  if (!product) return (
    <div style={{ padding: "4rem", textAlign: "center" }}>
      <h2>Product not found</h2>
      <Link to="/" style={{ color: "#1a1a2e" }}>← Back to products</Link>
    </div>
  );

  return (
    <div style={{ maxWidth: 900, margin: "2rem auto", padding: "0 2rem" }}>
      <Link to="/" style={{ color: "#6b7280", textDecoration: "none", fontSize: 14 }}>← Back to products</Link>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5rem", marginTop: "1.5rem" }}>
        <img src={product.image_url} alt={product.name}
          style={{ width: "100%", borderRadius: 12, objectFit: "cover", aspectRatio: "4/3" }} />

        <div>
          <span style={{ background: "#e0e7ff", color: "#3730a3", fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 20 }}>
            {product.category}
          </span>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700, margin: "1rem 0 0.5rem", color: "#111", lineHeight: 1.3 }}>
            {product.name}
          </h1>
          <p style={{ color: "#6b7280", fontSize: 14, lineHeight: 1.6, marginBottom: "1.25rem" }}>
            {product.description}
          </p>
          <p style={{ fontSize: "2rem", fontWeight: 700, color: "#1a1a2e", marginBottom: "1.5rem" }}>
            ${parseFloat(product.price).toFixed(2)}
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "1.25rem" }}>
            <label style={{ fontSize: 14, color: "#374151" }}>Quantity:</label>
            <div style={{ display: "flex", alignItems: "center", border: "1px solid #d1d5db", borderRadius: 8, overflow: "hidden" }}>
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}
                style={{ padding: "8px 14px", background: "#f9fafb", border: "none", cursor: "pointer", fontSize: 16 }}>−</button>
              <span style={{ padding: "8px 16px", fontWeight: 600 }}>{quantity}</span>
              <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                style={{ padding: "8px 14px", background: "#f9fafb", border: "none", cursor: "pointer", fontSize: 16 }}>+</button>
            </div>
            <span style={{ fontSize: 13, color: product.stock <= 10 ? "#b91c1c" : "#16a34a" }}>
              {product.stock === 0 ? "Out of stock" : product.stock <= 10 ? `Only ${product.stock} left` : `${product.stock} in stock`}
            </span>
          </div>

          <button onClick={handleAdd} disabled={product.stock === 0} style={{
            width: "100%", padding: "14px", fontSize: "15px", fontWeight: 600,
            background: added ? "#16a34a" : product.stock === 0 ? "#d1d5db" : "#1a1a2e",
            color: product.stock === 0 ? "#9ca3af" : "#fff",
            border: "none", borderRadius: 10,
            cursor: product.stock === 0 ? "not-allowed" : "pointer",
            transition: "background .2s"
          }}>
            {added ? "✓ Added to cart!" : product.stock === 0 ? "Out of stock" : "Add to cart"}
          </button>

          <Link to="/cart">
            <button style={{
              width: "100%", padding: "12px", marginTop: 10, fontSize: "14px",
              background: "transparent", color: "#1a1a2e", border: "1.5px solid #1a1a2e",
              borderRadius: 10, cursor: "pointer", fontWeight: 500
            }}>
              View cart
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
