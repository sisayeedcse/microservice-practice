const { createProxyMiddleware } = require("http-proxy-middleware");

// Service URLs - can be configured via environment variables
const AUTH_SERVICE_URL =
  process.env.AUTH_SERVICE_URL || "http://localhost:3001";
const PRODUCT_SERVICE_URL =
  process.env.PRODUCT_SERVICE_URL || "http://localhost:3002";
const ORDER_SERVICE_URL =
  process.env.ORDER_SERVICE_URL || "http://localhost:3003";

// Configure gateway routes
function setupRoutes(app) {
  // Forward /auth requests to auth-service
  app.use(
    "/auth",
    createProxyMiddleware({
      target: AUTH_SERVICE_URL,
      changeOrigin: true,
      pathRewrite: {
        "^/auth": "/auth", // Keep the /auth prefix
      },
      onProxyReq: (proxyReq, req, res) => {
        console.log(
          `[Gateway] Forwarding ${req.method} ${req.url} -> ${AUTH_SERVICE_URL}`
        );
      },
    })
  );

  // Forward /products requests to product-service
  app.use(
    "/products",
    createProxyMiddleware({
      target: PRODUCT_SERVICE_URL,
      changeOrigin: true,
      pathRewrite: {
        "^/products": "/products", // Keep the /products prefix
      },
      onProxyReq: (proxyReq, req, res) => {
        console.log(
          `[Gateway] Forwarding ${req.method} ${req.url} -> ${PRODUCT_SERVICE_URL}`
        );
      },
    })
  );

  // Forward /orders and /order requests to order-service
  app.use(
    "/order",
    createProxyMiddleware({
      target: ORDER_SERVICE_URL,
      changeOrigin: true,
      pathRewrite: {
        "^/order": "/order", // Keep the /order prefix
      },
      onProxyReq: (proxyReq, req, res) => {
        console.log(
          `[Gateway] Forwarding ${req.method} ${req.url} -> ${ORDER_SERVICE_URL}`
        );
      },
    })
  );

  app.use(
    "/orders",
    createProxyMiddleware({
      target: ORDER_SERVICE_URL,
      changeOrigin: true,
      pathRewrite: {
        "^/orders": "/orders", // Keep the /orders prefix
      },
      onProxyReq: (proxyReq, req, res) => {
        console.log(
          `[Gateway] Forwarding ${req.method} ${req.url} -> ${ORDER_SERVICE_URL}`
        );
      },
    })
  );

  console.log("Gateway routes configured:");
  console.log(`  /auth/* -> ${AUTH_SERVICE_URL}`);
  console.log(`  /products/* -> ${PRODUCT_SERVICE_URL}`);
  console.log(`  /order(s)/* -> ${ORDER_SERVICE_URL}`);
}

module.exports = { setupRoutes };
