const express = require("express");
const cors = require("cors");
const orderRoutes = require("./routes/order");

const app = express();
const PORT = process.env.PORT || 3003;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/", orderRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "OK", service: "order-service" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Order service running on port ${PORT}`);
});
