# ShopNow - MERN Stack E-Commerce Platform

## Features

### Backend
- JWT authentication and bcryptjs password encryption
- CRUD APIs for Products, Orders and User Profiles
- Product filtering, sorting and searching via query params
- Role-based access control (admin/user) using middleware
- Product recommendation system based on order history
- Centralized error handling
- Modular folder structure with controllers and routes

### Frontend
- Product listing with search, filter and sort
- Product detail page
- Shopping cart with quantity controls
- Order placement and order history
- Contact form with validation
- Login and Register on the same page
- Protected routes (orders page requires login)
- Global state management with Redux Toolkit
- Responsive UI with Bootstrap 5

## Test User Credentials

| Role  | Email                | Password |
|-------|----------------------|----------|
| Admin | admin@shopnow.com    | password |
| User  | john@example.com     | password |

## How to Run

### Backend
```bash
cd ecommerce-backend
npm install
npm run dev
```

### Frontend
```bash
cd ecommerce-frontend
npm install
npm run dev
```

## API Base URL
```
http://localhost:5000/api
```
