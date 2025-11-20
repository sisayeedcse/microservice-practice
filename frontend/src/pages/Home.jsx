import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      <h1>Microservices App</h1>
      <p>Welcome to the beginner-friendly microservices application!</p>

      <div style={{ marginTop: "30px" }}>
        <h2>Available Pages:</h2>
        <ul style={{ fontSize: "18px", lineHeight: "2" }}>
          <li>
            <Link to="/products" style={{ color: "#007bff" }}>
              Products
            </Link>{" "}
            - View all available products
          </li>
          <li>
            <Link to="/order" style={{ color: "#007bff" }}>
              Create Order
            </Link>{" "}
            - Place a new order
          </li>
        </ul>
      </div>

      <div
        style={{
          marginTop: "40px",
          padding: "20px",
          backgroundColor: "#f8f9fa",
          borderRadius: "5px",
        }}
      >
        <h3>Services:</h3>
        <ul>
          <li>Auth Service (Port 3001)</li>
          <li>Product Service (Port 3002)</li>
          <li>Order Service (Port 3003)</li>
          <li>API Gateway (Port 3000)</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
