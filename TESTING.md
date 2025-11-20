# 🧪 Quick Test Script for Microservices

## ✅ Docker Services Running

All containers are UP and running:

- ✅ Auth Service (port 3001)
- ✅ Product Service (port 3002)
- ✅ Order Service (port 3003)
- ✅ API Gateway (port 3000)
- ✅ Frontend (port 80)

---

## 🌐 Test in Browser

### 1. Open Frontend

Visit: **http://localhost**

You should see:

- Home page with navigation
- Links to Products and Create Order

### 2. Test Products Page

Click "Products" or visit: **http://localhost/products**

You should see 5 products displayed in cards.

### 3. Test Create Order

Click "Create Order" or visit: **http://localhost/order**

Fill in the form:

- User ID: 1
- Product ID: 2
- Quantity: 3

Click "Place Order" - you should see a success message.

---

## 🔧 Test with PowerShell Commands

### Test Gateway Health

```powershell
curl http://localhost:3000/health
```

### Test Auth Service - Register

```powershell
$headers = @{ "Content-Type" = "application/json" }
$body = @{ username = "john"; password = "pass123" } | ConvertTo-Json
Invoke-RestMethod -Method POST -Uri "http://localhost:3000/auth/register" -Headers $headers -Body $body
```

### Test Auth Service - Login

```powershell
$headers = @{ "Content-Type" = "application/json" }
$body = @{ username = "john"; password = "pass123" } | ConvertTo-Json
Invoke-RestMethod -Method POST -Uri "http://localhost:3000/auth/login" -Headers $headers -Body $body
```

### Test Product Service - Get All Products

```powershell
curl http://localhost:3000/products
```

### Test Product Service - Get Single Product

```powershell
curl http://localhost:3000/products/1
```

### Test Order Service - Create Order

```powershell
$headers = @{ "Content-Type" = "application/json" }
$body = @{ userId = 1; productId = 2; quantity = 3 } | ConvertTo-Json
Invoke-RestMethod -Method POST -Uri "http://localhost:3000/order" -Headers $headers -Body $body
```

### Test Order Service - Get All Orders

```powershell
curl http://localhost:3000/orders
```

---

## 📋 Useful Docker Commands

### View Running Containers

```powershell
docker ps
```

### View Container Logs

```powershell
docker logs auth-service
docker logs product-service
docker logs order-service
docker logs api-gateway
docker logs frontend
```

### Stop All Services

```powershell
docker-compose down
```

### Restart All Services

```powershell
docker-compose restart
```

### Rebuild and Restart

```powershell
docker-compose up --build -d
```

### Remove All Containers and Images

```powershell
docker-compose down --rmi all
```

---

## ✅ What to Check

1. **All 5 containers running**: `docker ps` should show 5 containers
2. **Gateway responds**: http://localhost:3000/health should return JSON
3. **Products load**: http://localhost:3000/products should return 5 products
4. **Frontend loads**: http://localhost should show the React app
5. **Order creation works**: Submit form on http://localhost/order

---

## 🎉 Success Indicators

If everything works, you should see:

✅ All containers show "Up" status
✅ Frontend displays correctly at http://localhost
✅ Products page shows 5 products
✅ Order form submits successfully
✅ No errors in container logs

---

## 🐛 If Something Fails

### Frontend not loading?

```powershell
docker logs frontend
```

### API not responding?

```powershell
docker logs api-gateway
```

### Services can't connect?

```powershell
docker network ls
docker network inspect microservice-practice_microservices-network
```

### Port conflict?

Stop other services using ports 80, 3000, 3001, 3002, 3003

### Complete reset:

```powershell
docker-compose down
docker system prune -a
docker-compose up --build -d
```

---

**Your microservices are running! 🚀**
