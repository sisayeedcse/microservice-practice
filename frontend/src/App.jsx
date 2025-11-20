import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Order from "./pages/Order";

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
        {/* Simple Navigation */}
        <nav
          style={{
            backgroundColor: "#333",
            padding: "15px",
            marginBottom: "20px",
            borderRadius: "5px",
          }}
        >
          <Link
            to="/"
            style={{
              color: "white",
              marginRight: "20px",
              textDecoration: "none",
            }}
          >
            Home
          </Link>
          <Link
            to="/products"
            style={{
              color: "white",
              marginRight: "20px",
              textDecoration: "none",
            }}
          >
            Products
          </Link>
          <Link to="/order" style={{ color: "white", textDecoration: "none" }}>
            Create Order
          </Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/order" element={<Order />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
