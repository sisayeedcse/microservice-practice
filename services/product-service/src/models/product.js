// Static product data (in-memory)
const products = [
  {
    id: 1,
    name: "Laptop",
    price: 999.99,
    category: "Electronics",
    inStock: true,
  },
  {
    id: 2,
    name: "Wireless Mouse",
    price: 29.99,
    category: "Electronics",
    inStock: true,
  },
  {
    id: 3,
    name: "Desk Chair",
    price: 199.99,
    category: "Furniture",
    inStock: false,
  },
  {
    id: 4,
    name: "USB Cable",
    price: 9.99,
    category: "Accessories",
    inStock: true,
  },
  {
    id: 5,
    name: "Monitor",
    price: 349.99,
    category: "Electronics",
    inStock: true,
  },
];

// Get all products
function getAllProducts() {
  return products;
}

// Get product by id
function getProductById(id) {
  return products.find((product) => product.id === id);
}

module.exports = {
  getAllProducts,
  getProductById,
};
