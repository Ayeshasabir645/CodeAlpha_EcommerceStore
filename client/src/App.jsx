import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import Navbar         from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import ProductListing from "./pages/ProductListing";
import ProductDetail  from "./pages/ProductDetail";
import Cart           from "./pages/Cart";
import Checkout       from "./pages/Checkout";
import Login          from "./pages/Login";
import Register       from "./pages/Register";
import { OrderHistory, OrderDetail } from "./pages/Orders";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Navbar />
          <Routes>
            <Route path="/"                element={<ProductListing />} />
            <Route path="/products/:id"    element={<ProductDetail />} />
            <Route path="/cart"            element={<Cart />} />
            <Route path="/login"           element={<Login />} />
            <Route path="/register"        element={<Register />} />

            {/* Protected routes — require login */}
            <Route path="/checkout"   element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
            <Route path="/orders"     element={<ProtectedRoute><OrderHistory /></ProtectedRoute>} />
            <Route path="/orders/:id" element={<ProtectedRoute><OrderDetail /></ProtectedRoute>} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
