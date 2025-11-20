const { getAllProducts, getProductById } = require("../models/product");

// Get all products
function getProducts(req, res) {
  const products = getAllProducts();

  res.status(200).json({
    message: "Products retrieved successfully",
    count: products.length,
    products: products,
  });
}

// Get single product by id
function getProduct(req, res) {
  const id = parseInt(req.params.id);

  const product = getProductById(id);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.status(200).json({
    message: "Product retrieved successfully",
    product: product,
  });
}

module.exports = {
  getProducts,
  getProduct,
};
