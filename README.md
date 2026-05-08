# MERN Stack E-Commerce Application

A complete, production-ready e-commerce platform built with MongoDB, Express.js, React, and Node.js. This project includes a full-featured admin dashboard, payment integration with Stripe, Redux state management, and responsive Tailwind CSS design.

## 🚀 Features

### Customer Features
- User authentication (Register, Login, Profile management)
- Browse and search products with filtering
- Shopping cart management
- Secure checkout process
- Order tracking and history
- Responsive design for all devices

### Admin Features
- Dashboard with real-time statistics
- Sales analytics and charts
- Product management (Create, Read, Update, Delete)
- Order management and status tracking
- User management
- Revenue tracking

### Technical Features
- Redux state management
- JWT authentication
- Payment integration (Stripe)
- MongoDB database with aggregations
- RESTful API
- Error handling and validation
- Responsive Tailwind CSS design

## 📁 Project Structure

```
ecommerce-mern/
├── backend/
│   ├── config/              # Configuration files
│   │   ├── db.js           # MongoDB connection
│   │   └── constants.js    # App constants
│   ├── controllers/         # Business logic
│   │   ├── userController.js
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   ├── paymentController.js
│   │   └── adminController.js
│   ├── models/             # MongoDB schemas
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Cart.js
│   ├── routes/             # API routes
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── paymentRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/         # Custom middleware
│   │   ├── auth.js        # JWT authentication
│   │   └── errorHandler.js
│   ├── utils/             # Utility functions
│   │   └── validators.js
│   ├── uploads/           # File storage
│   ├── server.js          # Express server
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   │   ├── Header.js
│   │   │   ├── Footer.js
│   │   │   └── ProductCard.js
│   │   ├── pages/         # Page components
│   │   │   ├── Home.js
│   │   │   ├── Shop.js
│   │   │   ├── ProductDetail.js
│   │   │   ├── CartPage.js
│   │   │   ├── Checkout.js
│   │   │   ├── Orders.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── admin/
│   │   │       ├── AdminDashboard.js
│   │   │       ├── ManageProducts.js
│   │   │       ├── ManageOrders.js
│   │   │       └── ManageUsers.js
│   │   ├── redux/        # Redux store
│   │   │   ├── store.js
│   │   │   └── slices/
│   │   │       ├── authSlice.js
│   │   │       ├── cartSlice.js
│   │   │       ├── productSlice.js
│   │   │       └── orderSlice.js
│   │   ├── utils/        # Utility functions
│   │   │   ├── api.js   # Axios instance
│   │   │   └── helpers.js
│   │   ├── styles/       # CSS files
│   │   │   └── index.css
│   │   ├── App.js        # Main app component
│   │   └── index.js      # React entry point
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
└── README.md
```

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Stripe** - Payment processing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **Redux Toolkit** - State management
- **React Router** - Routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **React Icons** - Icon library
- **React Hot Toast** - Notifications

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas)
- Stripe account

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
STRIPE_API_KEY=pk_test_your_stripe_public_key
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
```

5. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key
```

5. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/featured` - Get featured products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Cart
- `GET /api/cart` - Get user cart (protected)
- `POST /api/cart` - Add item to cart (protected)
- `PUT /api/cart/:productId` - Update cart item (protected)
- `DELETE /api/cart/:productId` - Remove item from cart (protected)
- `DELETE /api/cart` - Clear cart (protected)

### Orders
- `POST /api/orders` - Create order (protected)
- `GET /api/orders` - Get user orders (protected)
- `GET /api/orders/:id` - Get order details (protected)
- `PUT /api/orders/:id` - Update order status (admin)
- `GET /api/orders/admin/all` - Get all orders (admin)

### Payments
- `POST /api/payments/create-intent` - Create payment intent (protected)
- `POST /api/payments/confirm` - Confirm payment (protected)
- `POST /api/payments/webhook` - Stripe webhook

### Admin
- `GET /api/admin/stats` - Get dashboard stats (admin)
- `GET /api/admin/sales-stats` - Get sales statistics (admin)
- `GET /api/admin/users` - Get all users (admin)
- `PUT /api/admin/users/:id` - Update user role (admin)
- `DELETE /api/admin/users/:id` - Delete user (admin)

## 🎯 Usage

### Register & Login
1. Navigate to `/register` to create an account
2. Fill in your details and click Register
3. Login with your credentials

### Shopping
1. Browse products on `/shop`
2. Use filters to narrow down results
3. Click on a product to see details
4. Add items to cart
5. View cart and modify quantities
6. Proceed to checkout

### Checkout
1. Fill in shipping and payment information
2. Review order summary
3. Place order

### Admin Dashboard
1. Login with admin account
2. Navigate to `/admin`
3. View dashboard statistics
4. Manage products, orders, and users
5. View sales analytics

## 🔐 Environment Variables

### Backend (.env)
```
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
STRIPE_API_KEY=your_stripe_key
STRIPE_SECRET_KEY=your_stripe_secret
STRIPE_WEBHOOK_SECRET=your_webhook_secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email
SMTP_PASS=your_password
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLIC_KEY=your_stripe_public_key
```

## 📦 Installing Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## 🚀 Running the Application

### Development Mode

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm start
```

### Production Build

Frontend:
```bash
cd frontend
npm run build
```

## 🧪 Testing

```bash
# Backend testing
cd backend
npm test

# Frontend testing
cd frontend
npm test
```

## 📝 Database Models

### User
- firstName, lastName
- email (unique)
- password (hashed)
- phone
- avatar
- role (user, admin, vendor)
- address
- isActive, isVerified

### Product
- name
- description
- price, discountPrice
- category, subcategory
- images
- stock
- rating, reviewCount
- vendor (reference to User)
- sku
- tags
- isActive

### Cart
- user (reference)
- items (product, quantity)

### Order
- user (reference)
- items (product, quantity, price)
- shippingAddress
- paymentMethod
- totalAmount, shippingCost, tax, discount
- status, paymentStatus
- trackingNumber

## 🔄 State Management (Redux)

### Auth Slice
- user, token
- login, register, logout
- getProfile, updateProfile

### Cart Slice
- items
- getCart, addToCart, updateCartItem
- removeFromCart, clearCart

### Product Slice
- items, selectedProduct, featured
- getProducts, getProductById
- getFeaturedProducts

### Order Slice
- items, selectedOrder
- createOrder, getUserOrders
- getOrderById

## 🎨 Tailwind CSS Customization

The project uses Tailwind CSS with custom colors:
- Primary: #3b82f6 (Blue)
- Secondary: #10b981 (Green)
- Danger: #ef4444 (Red)
- Warning: #f59e0b (Amber)
- Dark: #1f2937
- Light: #f9fafb

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 💬 Support

For support, email support@eshop.com or open an issue in the repository.

## 🙏 Acknowledgments

- React and Redux documentation
- Tailwind CSS
- Stripe Payment Documentation
- MongoDB Documentation

## 📞 Contact

- Project Maintainer: Your Name
- Email: your.email@example.com
- GitHub: [@yourusername](https://github.com/yourusername)

---

Happy coding! 🎉
