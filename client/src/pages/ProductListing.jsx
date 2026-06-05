import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const CATEGORIES = ["All", "Electronics", "Accessories", "Kitchen", "Clothing"];

function StarRating({ rating }) {
  return (
    <span style={{ color: "#f59e0b", fontSize: "13px" }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
    </span>
  );
}

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div style={{
      background: "#fff", borderRadius: "12px", border: "1px solid #ececec",
      overflow: "hidden", display: "flex", flexDirection: "column",
      transition: "transform .2s, box-shadow .2s"
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,.10)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
    >
      <Link to={`/products/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
        <div style={{ position: "relative", overflow: "hidden" }}>
          <img src={product.image_url} alt={product.name}
            style={{ width: "100%", height: "200px", objectFit: "cover", display: "block" }} />
          {product.stock <= 10 && product.stock > 0 && (
            <span style={{
              position: "absolute", top: 10, left: 10, background: "#fee2e2",
              color: "#b91c1c", fontSize: "11px", fontWeight: 600, padding: "3px 8px", borderRadius: "20px"
            }}>Only {product.stock} left</span>
          )}
          <span style={{
            position: "absolute", top: 10, right: 10, background: "rgba(0,0,0,.55)",
            color: "#fff", fontSize: "11px", padding: "3px 8px", borderRadius: "20px"
          }}>{product.category}</span>
        </div>

        <div style={{ padding: "1rem 1rem 0.5rem", flex: 1 }}>
          <h3 style={{ fontSize: "14px", fontWeight: 600, marginBottom: "6px", lineHeight: 1.4 }}>
            {product.name}
          </h3>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
            <StarRating rating={product.rating || 4.5} />
            <span style={{ fontSize: "12px", color: "#9ca3af" }}>({product.reviews || 0})</span>
          </div>
          <p style={{ fontSize: "18px", fontWeight: 700, color: "#1a1a2e" }}>
            ${parseFloat(product.price).toFixed(2)}
          </p>
        </div>
      </Link>

      <div style={{ padding: "0.75rem 1rem 1rem" }}>
        <button onClick={handleAdd} disabled={product.stock === 0} style={{
          width: "100%", padding: "9px",
          background: added ? "#16a34a" : product.stock === 0 ? "#d1d5db" : "#1a1a2e",
          color: product.stock === 0 ? "#9ca3af" : "#fff",
          border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: 500,
          cursor: product.stock === 0 ? "not-allowed" : "pointer",
          transition: "background .2s"
        }}>
          {added ? "✓ Added to cart" : product.stock === 0 ? "Out of stock" : "Add to cart"}
        </button>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #ececec", overflow: "hidden" }}>
      <div style={{ height: 200, background: "#f0f0f0" }} />
      <div style={{ padding: "1rem" }}>
        {[100, 60, 80].map((w, i) => (
          <div key={i} style={{ height: 14, borderRadius: 6, background: "#f0f0f0", marginBottom: 10, width: `${w}%` }} />
        ))}
      </div>
    </div>
  );
}

export default function ProductListing() {
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);
  const [search,   setSearch]   = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy,   setSortBy]   = useState("default");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Failed to load products");
        setProducts(await res.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filtered = products
    .filter(p => category === "All" || p.category === category)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "price-asc")  return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating")     return (b.rating || 0) - (a.rating || 0);
      return 0;
    });

  return (
    <div style={{ background: "#f8f8f6", minHeight: "100vh" }}>
      {error && (
        <div style={{ background: "#fef2f2", borderBottom: "1px solid #fecaca", color: "#b91c1c", padding: "1rem 2rem", fontSize: 14 }}>
          Error: {error}
        </div>
      )}

      {/* Controls */}
      <div style={{
        padding: "1.25rem 2rem", background: "#fff", borderBottom: "1px solid #e5e5e5",
        display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center"
      }}>
        <input
          type="text" placeholder="Search products..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{
            flex: 1, minWidth: 200, padding: "9px 14px", border: "1px solid #d1d5db",
            borderRadius: "8px", fontSize: 14, outline: "none"
          }}
        />
        <select value={category} onChange={e => setCategory(e.target.value)}
          style={{ padding: "9px 14px", border: "1px solid #d1d5db", borderRadius: "8px", fontSize: 14, background: "#fff", cursor: "pointer" }}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)}
          style={{ padding: "9px 14px", border: "1px solid #d1d5db", borderRadius: "8px", fontSize: 14, background: "#fff", cursor: "pointer" }}>
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
        {!loading && <span style={{ fontSize: 13, color: "#6b7280", marginLeft: "auto" }}>{filtered.length} products</span>}
      </div>

      {/* Grid */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        gap: "1.5rem", padding: "2rem", maxWidth: 1400, margin: "0 auto"
      }}>
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
          : filtered.length === 0
            ? <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "4rem", color: "#6b7280" }}>
                <h2 style={{ marginBottom: 8 }}>No products found</h2>
                <p>Try a different search or filter.</p>
              </div>
            : filtered.map(p => <ProductCard key={p.id} product={p} />)
        }
      </div>
    </div>
  );
}
