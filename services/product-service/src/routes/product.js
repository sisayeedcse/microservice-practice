const express = require("express");
const router = express.Router();
const { getProducts, getProduct } = require("../controllers/productController");

// Get all products
router.get("/products", getProducts);

// Get single product by id
router.get("/products/:id", getProduct);

module.exports = router;
