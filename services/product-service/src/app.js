const express = require("express");
const cors = require("cors");
const productRoutes = require("./routes/product");

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/", productRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "OK", service: "product-service" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Product service running on port ${PORT}`);
});
