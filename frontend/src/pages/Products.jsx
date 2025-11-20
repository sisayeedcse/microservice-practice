import { useState, useEffect } from "react";
import axios from "axios";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products when component loads
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      // Call API gateway
      const response = await axios.get("http://localhost:3000/products");

      setProducts(response.data.products || []);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
      console.error("Error fetching products:", err);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        Loading products...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ color: "red", padding: "20px" }}>
        <h2>Error loading products</h2>
        <p>{error}</p>
        <button
          onClick={fetchProducts}
          style={{ padding: "10px 20px", cursor: "pointer" }}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
      <h1>Products</h1>
      <p>Total products: {products.length}</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              padding: "20px",
              borderRadius: "8px",
              backgroundColor: "#fff",
            }}
          >
            <h3>{product.name}</h3>
            <p style={{ color: "#666" }}>Category: {product.category}</p>
            <p
              style={{ fontSize: "20px", fontWeight: "bold", color: "#28a745" }}
            >
              ${product.price}
            </p>
            <p
              style={{
                color: product.inStock ? "#28a745" : "#dc3545",
                fontWeight: "bold",
              }}
            >
              {product.inStock ? "✓ In Stock" : "✗ Out of Stock"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
