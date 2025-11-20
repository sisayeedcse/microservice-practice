# Microservices Practice Project

A simple microservices application built with Node.js, React, and Docker. Perfect for learning!

## 📋 What's Inside?

This project has 5 parts:

- **Auth Service** - Handles user registration and login
- **Product Service** - Shows available products
- **Order Service** - Creates and manages orders
- **API Gateway** - Main entry point that connects to all services
- **Frontend** - React website to interact with everything

## 🚀 How to Run Everything (Easy Way)

### Using Docker Compose (Recommended)

1. **Make sure Docker is installed and running on your computer**

2. **Open terminal in the project folder**

3. **Run this command:**

   ```bash
   docker-compose up --build
   ```

4. **Wait a few minutes for everything to start**

5. **Open your browser and visit:**

   - Frontend: http://localhost
   - API Gateway: http://localhost:3000

6. **To stop everything:**
   ```bash
   docker-compose down
   ```

## 🛠️ How to Run Services Individually

### Running Backend Services Locally

Each service needs to be started in its own terminal window.

#### 1. Auth Service (Port 3001)

```bash
cd services/auth-services
npm install
npm start
```

#### 2. Product Service (Port 3002)

```bash
cd services/product-service
npm install
npm start
```

#### 3. Order Service (Port 3003)

```bash
cd services/order-service
npm install
npm start
```

#### 4. API Gateway (Port 3000)

```bash
cd services/gateway
npm install
npm start
```

### Running Frontend Locally

Open a new terminal and run:

```bash
cd frontend
npm install
npm run dev
```

Visit: http://localhost:5173

## 🧪 Testing the Services

You can test the services using your browser or a tool like Postman.

### Test Auth Service

**Register a new user:**

```bash
curl -X POST http://localhost:3000/auth/register -H "Content-Type: application/json" -d "{\"username\":\"john\",\"password\":\"pass123\"}"
```

**Login:**

```bash
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\"username\":\"john\",\"password\":\"pass123\"}"
```

### Test Product Service

**Get all products:**

```bash
curl http://localhost:3000/products
```

**Get one product:**

```bash
curl http://localhost:3000/products/1
```

### Test Order Service

**Create an order:**

```bash
curl -X POST http://localhost:3000/order -H "Content-Type: application/json" -d "{\"userId\":1,\"productId\":2,\"quantity\":3}"
```

**Get all orders:**

```bash
curl http://localhost:3000/orders
```

## 🌐 Using the Frontend

1. Open http://localhost (with Docker) or http://localhost:5173 (local dev)
2. Click on **Products** to see all available products
3. Click on **Create Order** to place a new order
4. Fill in the form and submit

## 📂 Project Structure

```
microservice-practice/
├── services/
│   ├── auth-services/       # User registration & login
│   ├── product-service/     # Product listings
│   ├── order-service/       # Order management
│   └── gateway/             # API Gateway (main entry)
├── frontend/                # React website
├── docker-compose.yml       # Run everything together
└── README.md               # This file
```

## 🔧 Ports Used

| Service         | Port                       |
| --------------- | -------------------------- |
| Frontend        | 80 (Docker) / 5173 (Local) |
| API Gateway     | 3000                       |
| Auth Service    | 3001                       |
| Product Service | 3002                       |
| Order Service   | 3003                       |

## ✅ Quick Start Checklist

- [ ] Install Node.js (version 18 or higher)
- [ ] Install Docker Desktop
- [ ] Clone this project
- [ ] Run `docker-compose up --build`
- [ ] Open http://localhost in your browser
- [ ] Done! 🎉

## 🐛 Troubleshooting

**Problem: Port already in use**

- Stop other programs using ports 3000-3003 or port 80
- Or run `docker-compose down` to stop containers

**Problem: Docker build fails**

- Make sure Docker Desktop is running
- Try `docker-compose down` then `docker-compose up --build` again

**Problem: Services can't connect to each other**

- When running with Docker Compose, they connect automatically
- When running locally, make sure all services are started

**Problem: Frontend can't fetch data**

- Make sure the API Gateway is running on port 3000
- Check if all backend services are running

## 📚 Learn More

- **Node.js & Express**: Backend framework used for all services
- **React & Vite**: Frontend framework
- **Docker**: Containerization platform
- **Microservices**: Each service runs independently

## 🎯 What You Can Do Next

1. Add more products to the product service
2. Create a user profile page
3. Add authentication tokens (JWT)
4. Connect to a real database (MongoDB, PostgreSQL)
5. Add more features to the frontend

## 📝 Notes

- All data is stored in memory (resets when you restart)
- No database needed - perfect for learning!
- Passwords are NOT encrypted (don't use real passwords!)
- This is for learning purposes, not production use

Happy coding! 🚀
