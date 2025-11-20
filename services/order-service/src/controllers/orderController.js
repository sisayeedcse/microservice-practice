const {
  createOrder,
  getAllOrders,
  getOrderById,
  getOrdersByUserId,
} = require("../models/order");

// Create a new order
function placeOrder(req, res) {
  const { userId, productId, quantity } = req.body;

  // Simple validation
  if (!userId || !productId || !quantity) {
    return res.status(400).json({
      message: "userId, productId, and quantity are required",
    });
  }

  // Validate quantity is a positive number
  if (quantity <= 0) {
    return res.status(400).json({
      message: "Quantity must be greater than 0",
    });
  }

  // Create the order
  const order = createOrder(userId, productId, quantity);

  res.status(201).json({
    message: "Order placed successfully",
    order: order,
  });
}

// Get all orders
function getOrders(req, res) {
  const orders = getAllOrders();

  res.status(200).json({
    message: "Orders retrieved successfully",
    count: orders.length,
    orders: orders,
  });
}

// Get single order by id
function getOrder(req, res) {
  const id = parseInt(req.params.id);

  const order = getOrderById(id);

  if (!order) {
    return res.status(404).json({
      message: "Order not found",
    });
  }

  res.status(200).json({
    message: "Order retrieved successfully",
    order: order,
  });
}

// Get orders by user id
function getUserOrders(req, res) {
  const userId = parseInt(req.params.userId);

  const orders = getOrdersByUserId(userId);

  res.status(200).json({
    message: "User orders retrieved successfully",
    count: orders.length,
    orders: orders,
  });
}

module.exports = {
  placeOrder,
  getOrders,
  getOrder,
  getUserOrders,
};
