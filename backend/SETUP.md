# MERN E-Commerce Backend Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- npm (comes with Node.js)
- MongoDB (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- Postman (optional, for API testing) - [Download](https://www.postman.com/downloads/)

## Installation Steps

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Install Dependencies

Install all required npm packages:

```bash
npm install
```

This will install the following packages:
- **express** - Web application framework
- **mongoose** - MongoDB object modeling
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **dotenv** - Environment variable loading
- **cors** - CORS middleware
- **multer** - File upload handling
- **express-validator** - Data validation
- **stripe** - Payment processing
- **body-parser** - Request parsing
- **helmet** - Security headers

### Step 3: Configure Environment Variables

1. Create a `.env` file by copying the example:

```bash
cp .env.example .env
```

2. Edit the `.env` file and update the following variables:

```env
# Database Configuration
MONGO_URI=mongodb://localhost:27017/ecommerce
# or for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
JWT_EXPIRE=7d

# Server Configuration
PORT=5000
NODE_ENV=development

# Stripe Configuration (optional for payment testing)
STRIPE_API_KEY=pk_test_your_stripe_public_key
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_test_your_webhook_secret

# Email Configuration (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

### Step 4: Set Up MongoDB

#### Option A: Local MongoDB

1. Start MongoDB service:

```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

2. Verify MongoDB is running:

```bash
mongo
```

#### Option B: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get your connection string
4. Update `MONGO_URI` in `.env`

### Step 5: Start the Development Server

```bash
npm run dev
```

The server will start on `http://localhost:5000`

You should see:
```
Server running on port 5000
MongoDB Connected: localhost
```

## API Testing

### Using Postman

1. Open Postman
2. Import the collection (create requests as needed)
3. Test endpoints

### Basic Endpoints to Test

#### Register User
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Products
```
GET http://localhost:5000/api/products
```

#### Get Featured Products
```
GET http://localhost:5000/api/products/featured
```

## Stripe Setup (Optional)

1. Create a [Stripe](https://stripe.com) account
2. Get your test API keys from the Dashboard
3. Add them to `.env`:
   - `STRIPE_API_KEY` - Publishable key
   - `STRIPE_SECRET_KEY` - Secret key

## Database Models

The backend uses the following MongoDB models:

### User
- firstName, lastName
- email (unique)
- password (encrypted)
- phone
- avatar
- role (user, admin, vendor)
- address (street, city, state, zipCode, country)
- isActive, isVerified
- timestamps

### Product
- name
- description
- price, discountPrice
- category, subcategory
- images (array of URLs)
- stock
- rating, reviewCount
- vendor (reference to User)
- sku
- tags
- isActive
- timestamps

### Cart
- user (reference to User)
- items (array with product reference and quantity)
- timestamps

### Order
- user (reference to User)
- items (array with product details)
- shippingAddress
- paymentMethod
- totalAmount, shippingCost, tax, discount
- status, paymentStatus
- trackingNumber
- notes
- timestamps

## API Routes

### Authentication Routes
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update profile (protected)

### Product Routes
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/featured` - Get featured products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Cart Routes
- `GET /api/cart` - Get user cart (protected)
- `POST /api/cart` - Add to cart (protected)
- `PUT /api/cart/:productId` - Update cart item (protected)
- `DELETE /api/cart/:productId` - Remove from cart (protected)
- `DELETE /api/cart` - Clear cart (protected)

### Order Routes
- `POST /api/orders` - Create order (protected)
- `GET /api/orders` - Get user orders (protected)
- `GET /api/orders/:id` - Get order details (protected)
- `PUT /api/orders/:id` - Update order (admin only)
- `GET /api/orders/admin/all` - Get all orders (admin only)

### Payment Routes
- `POST /api/payments/create-intent` - Create payment intent (protected)
- `POST /api/payments/confirm` - Confirm payment (protected)
- `POST /api/payments/webhook` - Handle Stripe webhook

### Admin Routes
- `GET /api/admin/stats` - Get dashboard stats (admin only)
- `GET /api/admin/sales-stats` - Get sales statistics (admin only)
- `GET /api/admin/users` - Get all users (admin only)
- `PUT /api/admin/users/:id` - Update user role (admin only)
- `DELETE /api/admin/users/:id` - Delete user (admin only)

## Debugging

### Check if MongoDB is running
```bash
mongo
```

### View server logs
The server logs are printed in the terminal where you ran `npm run dev`

### Test API endpoints
Use curl or Postman to test endpoints

```bash
# Test server
curl http://localhost:5000/api/products
```

## Troubleshooting

### MongoDB Connection Failed
- Ensure MongoDB is running
- Check `MONGO_URI` in `.env` is correct
- Verify MongoDB credentials

### Port 5000 Already in Use
Change PORT in `.env` or kill the process using the port:

```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

### Missing Dependencies
Run:
```bash
npm install
```

### JWT Token Errors
- Ensure `JWT_SECRET` is set in `.env`
- Check token is being sent in Authorization header: `Bearer <token>`

## Production Deployment

Before deploying to production:

1. Set `NODE_ENV=production` in `.env`
2. Use strong, unique `JWT_SECRET`
3. Enable Helmet middleware for security
4. Use environment-specific variables
5. Use MongoDB Atlas for production database
6. Enable HTTPS
7. Use real Stripe keys (not test keys)
8. Set up proper error logging

## Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [JWT Documentation](https://jwt.io/)
- [Stripe API Documentation](https://stripe.com/docs/api)

## Support

If you encounter issues:
1. Check the error message in the terminal
2. Verify all environment variables are set correctly
3. Ensure MongoDB is running
4. Check that all dependencies are installed

For more help, refer to the main [README.md](./README.md)
