# 💊 NetPharma — Online Pharmacy Platform

<div align="center">

**A modern, full-stack online pharmacy application with real-time inventory management, JWT authentication, and a beautiful Angular frontend.**

[![Angular](https://img.shields.io/badge/Angular-19-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![.NET](https://img.shields.io/badge/.NET-10.0-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![SQL Server](https://img.shields.io/badge/SQL%20Server-Express-CC2927?style=for-the-badge&logo=microsoftsqlserver&logoColor=white)](https://www.microsoft.com/en-us/sql-server)
[![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [API Endpoints](#-api-endpoints)
- [Database Schema](#-database-schema)
- [Screenshots](#-screenshots)
- [Security](#-security)

---

## 🔍 Overview

**NetPharma** is a complete e-commerce pharmacy platform built for the HCL Hackathon. Users can browse 96 medicines across 8 categories, add them to cart, place orders, and track their order history — all backed by a real SQL Server database with live inventory management.

When a user places an order, the stock is **automatically decremented** in the database. If stock is insufficient, the order is rejected.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔐 **Authentication** | JWT-based login & signup with password hashing (BCrypt) |
| 🛒 **Shopping Cart** | Add/remove items, adjust quantities, view stock availability |
| 📦 **Order Management** | Place orders with real-time stock decrement, view order history |
| 📊 **Inventory Tracking** | 96 seeded products with stock management (auto-decrease on order) |
| 🔍 **Product Search** | Search medicines by name or description |
| 📂 **Category Browsing** | 8 categories — Baby Care, Vitamins, First Aid, Protein, and more |
| 📝 **Prescription Upload** | Upload prescription for restricted medicines |
| 🌙 **Dark/Light Theme** | Toggle between dark and light modes |
| 🛡️ **Route Guards** | Protected routes for authenticated users only |
| 🔗 **Auto Token Attach** | HTTP interceptor adds JWT token to every API request |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| **Angular 19** | SPA framework with standalone components |
| **TypeScript** | Type-safe development |
| **RxJS** | Reactive state management & HTTP handling |
| **CSS3** | Custom styling with CSS variables, glassmorphism, animations |

### Backend
| Technology | Purpose |
|-----------|---------|
| **ASP.NET Core 10** | RESTful API framework |
| **Entity Framework Core** | ORM with code-first migrations |
| **SQL Server Express** | Relational database |
| **BCrypt.Net** | Password hashing |
| **JWT Bearer** | Token-based authentication |
| **Swagger** | API documentation |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      ANGULAR FRONTEND                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │   Home   │  │Categories│  │  Product  │  │   Cart   │   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘   │
│       │              │              │              │         │
│  ┌────▼──────────────▼──────────────▼──────────────▼─────┐  │
│  │          ProductService  │  OrderService              │  │
│  │          AuthService     │  CartService               │  │
│  └────────────────────┬──────────────────────────────────┘  │
│                       │  HTTP + JWT Token (Interceptor)      │
└───────────────────────┼─────────────────────────────────────┘
                        │
                   HTTPS :7294
                        │
┌───────────────────────▼─────────────────────────────────────┐
│                    ASP.NET CORE API                          │
│  ┌────────────────┐  ┌──────────────┐  ┌────────────────┐  │
│  │AuthController  │  │ProductsCtrl  │  │ OrdersCtrl     │  │
│  │ /register      │  │ GET /all     │  │ POST /place    │  │
│  │ /login         │  │ GET /{id}    │  │ GET /my-orders │  │
│  │ /profile       │  │ GET /cat     │  │ (stock mgmt)   │  │
│  └───────┬────────┘  └──────┬───────┘  └───────┬────────┘  │
│          │                  │                   │            │
│  ┌───────▼──────────────────▼───────────────────▼────────┐  │
│  │              Entity Framework Core (DbContext)        │  │
│  └───────────────────────┬───────────────────────────────┘  │
└──────────────────────────┼──────────────────────────────────┘
                           │
                    ┌──────▼───────┐
                    │  SQL Server  │
                    │   Express    │
                    │  ┌────────┐  │
                    │  │ Users  │  │
                    │  │Products│  │
                    │  │ Orders │  │
                    │  │OrderItm│  │
                    │  └────────┘  │
                    └──────────────┘
```

---

## 📁 Project Structure

```
HCL Hackathon/
├── frontend/                          # Angular 19 SPA
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   └── navbar/            # Navigation bar + search + theme toggle
│   │   │   ├── guards/
│   │   │   │   └── auth.guard.ts      # Route protection
│   │   │   ├── interceptors/
│   │   │   │   └── auth.interceptor.ts # Auto JWT token attachment
│   │   │   ├── models/
│   │   │   │   └── product.model.ts   # Product interface
│   │   │   ├── pages/
│   │   │   │   ├── home/              # Landing page + deals + featured
│   │   │   │   ├── categories/        # Browse by category
│   │   │   │   ├── product/           # Product detail page
│   │   │   │   ├── cart/              # Shopping cart + Place Order
│   │   │   │   ├── order/             # Order history
│   │   │   │   ├── login/             # Login form
│   │   │   │   └── signup/            # Registration form
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts    # Login, register, token management
│   │   │   │   ├── product.service.ts # Fetch products from API
│   │   │   │   ├── order.service.ts   # Place orders, fetch history
│   │   │   │   └── cart.service.ts    # Client-side cart state
│   │   │   └── app.routes.ts          # Route definitions
│   │   └── environments/
│   │       ├── environment.ts         # Dev API URL
│   │       └── environment.prod.ts    # Prod API URL
│   └── package.json
│
└── project/
    └── API/                           # ASP.NET Core 10 API
        ├── Controllers/
        │   ├── AuthController.cs      # Register, Login, Profile
        │   ├── ProductsController.cs  # GET products
        │   └── OrdersController.cs    # POST order, GET orders
        ├── Models/
        │   ├── User.cs                # User entity
        │   ├── Product.cs             # Product entity (with Stock)
        │   ├── Order.cs               # Order entity
        │   └── OrderItem.cs           # Order line item entity
        ├── DTOs/
        │   ├── LoginDTO.cs            # Login request
        │   ├── RegisterDTO.cs         # Registration request
        │   └── PlaceOrderDTO.cs       # Place order request
        ├── Data/
        │   └── AppDbContext.cs        # EF Core context + seed data
        ├── Services/
        │   └── JwtService.cs          # JWT token generation
        ├── appsettings.json           # DB connection + JWT config
        └── Program.cs                 # App startup + middleware
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and **npm**
- **.NET SDK** 10.0+
- **SQL Server Express** (LocalDB or full instance)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd "HCL Hackathon"
```

### 2. Setup Backend

```bash
cd project/API

# Restore NuGet packages
dotnet restore

# Update the connection string in appsettings.json if needed
# Default: Server=LAPTOP-1SDNE6R2\SQLEXPRESS;Database=RegisterAndLginDB

# Install EF Core tools (if not installed)
dotnet tool install --global dotnet-ef

# Apply migrations (creates tables + seeds 96 products)
dotnet ef database update

# Run the API
dotnet run --launch-profile https
```

> ✅ API will be running at **https://localhost:7294**

### 3. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm start
```

> ✅ App will be running at **http://localhost:4200**

### 4. Open in Browser

Navigate to `http://localhost:4200` — you're ready to go!

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/Auth/register` | ❌ | Register a new user |
| `POST` | `/api/Auth/login` | ❌ | Login and receive JWT token |
| `GET` | `/api/Auth/profile` | 🔒 | Get logged-in user's profile |

### Products

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/Products` | ❌ | Get all products (with stock) |
| `GET` | `/api/Products/{id}` | ❌ | Get single product by ID |
| `GET` | `/api/Products/category/{category}` | ❌ | Get products by category |

### Orders

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/Orders` | 🔒 | Place order (**decrements stock**) |
| `GET` | `/api/Orders` | 🔒 | Get logged-in user's order history |

#### Place Order — Request Body

```json
{
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 5, "quantity": 1 }
  ]
}
```

#### Place Order — Response

```json
{
  "orderId": 1,
  "total": 2147,
  "status": "Pending",
  "items": 2
}
```

> ⚠️ If stock is insufficient, the API returns `400 Bad Request` with message: _"Insufficient stock for 'Product Name'. Available: X, Requested: Y"_

---

## 🗃️ Database Schema

```
┌──────────────┐       ┌──────────────────┐       ┌──────────────┐
│    Users     │       │     Orders       │       │   Products   │
├──────────────┤       ├──────────────────┤       ├──────────────┤
│ Id       PK │◄──┐   │ Id           PK │       │ Id       PK │
│ Name        │   └───│ UserId       FK │       │ Name        │
│ Email       │       │ OrderDate       │       │ Price       │
│ PasswordHash│       │ Total           │       │ Description │
└──────────────┘       │ Status          │       │ ImageUrl    │
                       └────────┬─────────┘       │ Category    │
                                │                 │ Stock       │
                       ┌────────▼─────────┐       └──────┬───────┘
                       │   OrderItems    │              │
                       ├──────────────────┤              │
                       │ Id           PK │              │
                       │ OrderId      FK │──────────────┘
                       │ ProductId    FK │
                       │ Quantity        │
                       │ UnitPrice       │
                       └──────────────────┘
```

### Seeded Data

- **96 products** across **8 categories**, each with **stock = 10**
- Categories: `baby-care`, `pregnancy`, `physical-health-wellness`, `vitamins`, `daily-needs`, `protein-powder`, `old-age`, `first-aid`

---

## 📸 Screenshots

### Home Page — Products from Database
Products are fetched live from the SQL Server database via API.

### Cart — With Stock Info & Place Order
Cart displays real stock availability and allows placing orders directly.

### Orders — Real Order History
After placing an order, users can view complete order history with item details.

---

## 🔒 Security

| Feature | Implementation |
|---------|---------------|
| **Password Hashing** | BCrypt.Net (salted hashing) |
| **Authentication** | JWT Bearer tokens (configurable expiry) |
| **Route Protection** | Angular `authGuard` on sensitive routes |
| **Token Management** | Stored in `localStorage`, auto-attached via `HttpInterceptor` |
| **CORS** | Configured to allow frontend origin |
| **Stock Validation** | Server-side check inside database transaction |

---

## 🔧 Configuration

### Backend — `appsettings.json`

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=RegisterAndLginDB;Trusted_Connection=true;TrustServerCertificate=true"
  },
  "Jwt": {
    "Key": "your-secret-key",
    "Issuer": "NetPharma",
    "Audience": "NetPharmaUsers",
    "ExpiryMinutes": 60
  }
}
```

### Frontend — `environment.ts`

```typescript
export const environment = {
  production: false,
  apiUrl: 'https://localhost:7294/api'
};
```

---

## 👥 Team

Built for the **HCL Hackathon**.

---

<div align="center">
  <b>Made with ❤️ using Angular + ASP.NET Core + SQL Server</b>
</div>
