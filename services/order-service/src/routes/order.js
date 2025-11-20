const express = require("express");
const router = express.Router();
const {
  placeOrder,
  getOrders,
  getOrder,
  getUserOrders,
} = require("../controllers/orderController");

// Place a new order
router.post("/order", placeOrder);

// Get all orders
router.get("/orders", getOrders);

// Get single order by id
router.get("/order/:id", getOrder);

// Get orders by user id
router.get("/orders/user/:userId", getUserOrders);

module.exports = router;
