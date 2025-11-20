// In-memory order storage
const orders = [];

// Create a new order
function createOrder(userId, productId, quantity) {
  const order = {
    id: orders.length + 1,
    userId: userId,
    productId: productId,
    quantity: quantity,
    status: "pending",
    createdAt: new Date(),
  };

  orders.push(order);
  return order;
}

// Get all orders
function getAllOrders() {
  return orders;
}

// Get order by id
function getOrderById(id) {
  return orders.find((order) => order.id === id);
}

// Get orders by user id
function getOrdersByUserId(userId) {
  return orders.filter((order) => order.userId === userId);
}

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  getOrdersByUserId,
};
