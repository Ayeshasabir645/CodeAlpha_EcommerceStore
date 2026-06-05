import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cartCount }    = useContext(CartContext);
  const navigate         = useNavigate();

  const handleLogout = () => { logout(); navigate("/"); };

  return (
    <nav style={{
      background: "#1a1a2e", color: "#fff", padding: "0 2rem",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: "60px", position: "sticky", top: 0, zIndex: 100,
      boxShadow: "0 2px 8px rgba(0,0,0,0.3)"
    }}>
      <Link to="/" style={{ color: "#fff", textDecoration: "none", fontSize: "1.2rem", fontWeight: 700, letterSpacing: "-0.5px" }}>
        ShopAlpha
      </Link>

      <div style={{ display: "flex", alignItems: "center", gap: "1rem", fontSize: "14px" }}>
        <Link to="/" style={{ color: "#ccc", textDecoration: "none" }}>Products</Link>

        {user ? (
          <>
            <Link to="/orders" style={{ color: "#ccc", textDecoration: "none" }}>My Orders</Link>
            <span style={{ color: "#888" }}>|</span>
            <span style={{ color: "#ccc" }}>Hi, {user.name.split(" ")[0]}</span>
            <button onClick={handleLogout} style={{
              background: "transparent", border: "1px solid #555", color: "#ccc",
              padding: "5px 12px", borderRadius: "6px", cursor: "pointer", fontSize: "13px"
            }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login"    style={{ color: "#ccc", textDecoration: "none" }}>Login</Link>
            <Link to="/register" style={{
              background: "#e63946", color: "#fff", textDecoration: "none",
              padding: "6px 14px", borderRadius: "6px", fontSize: "13px", fontWeight: 500
            }}>Sign up</Link>
          </>
        )}

        <Link to="/cart" style={{ textDecoration: "none" }}>
          <button style={{
            background: cartCount > 0 ? "#e63946" : "#2d2d4e", color: "#fff",
            border: "none", padding: "6px 14px", borderRadius: "8px",
            cursor: "pointer", fontSize: "13px", fontWeight: 500,
            display: "flex", alignItems: "center", gap: "6px"
          }}>
            🛒 Cart {cartCount > 0 && <span style={{
              background: "#fff", color: "#e63946", borderRadius: "10px",
              padding: "1px 7px", fontSize: "11px", fontWeight: 700
            }}>{cartCount}</span>}
          </button>
        </Link>
      </div>
    </nav>
  );
}
