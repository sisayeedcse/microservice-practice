const express = require("express");
const cors = require("cors");
const { setupRoutes } = require("./routes/gatewayRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Setup proxy routes
setupRoutes(app);

// Gateway health check
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    service: "api-gateway",
    timestamp: new Date().toISOString(),
  });
});

// Welcome route
app.get("/", (req, res) => {
  res.json({
    message: "API Gateway",
    routes: {
      auth: "/auth/*",
      products: "/products/*",
      orders: "/orders/* and /order/*",
    },
  });
});

// Start gateway
app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
  console.log(`Gateway URL: http://localhost:${PORT}`);
});
