# MERN E-Commerce Frontend Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- npm (comes with Node.js)
- Backend server running on `http://localhost:5000`
- Code editor (VS Code recommended)

## Installation Steps

### Step 1: Navigate to Frontend Directory

```bash
cd frontend
```

### Step 2: Install Dependencies

Install all required npm packages:

```bash
npm install
```

This will install the following packages:
- **react** - UI library
- **react-dom** - React DOM renderer
- **react-router-dom** - Client-side routing
- **axios** - HTTP client
- **react-icons** - Icon library
- **react-hot-toast** - Notification library
- **@reduxjs/toolkit** - State management
- **react-redux** - Redux bindings
- **@stripe/react-stripe-js** - Stripe integration
- **recharts** - Data visualization
- **tailwindcss** - CSS framework
- **postcss** - CSS processor
- **autoprefixer** - CSS vendor prefixer

### Step 3: Configure Environment Variables

1. Create a `.env` file by copying the example:

```bash
cp .env.example .env
```

2. Edit the `.env` file:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api

# Stripe Configuration
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key
```

Replace with your actual values:
- `REACT_APP_API_URL` - Your backend API URL (default: localhost:5000)
- `REACT_APP_STRIPE_PUBLIC_KEY` - Get from Stripe Dashboard

### Step 4: Tailwind CSS Setup

Tailwind CSS is already configured. The following files are set up:
- `tailwind.config.js` - Tailwind configuration
- `postcss.config.js` - PostCSS configuration
- `src/styles/index.css` - Global styles with Tailwind directives

### Step 5: Start the Development Server

```bash
npm start
```

The application will open automatically at `http://localhost:3000`

## File Structure

```
src/
├── components/
│   ├── Header.js
│   ├── Footer.js
│   └── ProductCard.js
├── pages/
│   ├── Home.js
│   ├── Shop.js
│   ├── ProductDetail.js
│   ├── CartPage.js
│   ├── Checkout.js
│   ├── Login.js
│   ├── Register.js
│   ├── Orders.js
│   └── admin/
│       ├── AdminDashboard.js
│       ├── ManageProducts.js
│       ├── ManageOrders.js
│       └── ManageUsers.js
├── redux/
│   ├── store.js
│   └── slices/
│       ├── authSlice.js
│       ├── cartSlice.js
│       ├── productSlice.js
│       └── orderSlice.js
├── utils/
│   ├── api.js
│   └── helpers.js
├── styles/
│   └── index.css
├── App.js
└── index.js
```

## Key Features Explained

### Redux State Management

The app uses Redux Toolkit for state management with the following slices:

#### Auth Slice
Manages user authentication and profile

```javascript
// Login
dispatch(loginUser({ email, password }))

// Register
dispatch(registerUser({ firstName, lastName, email, password }))

// Get Profile
dispatch(getProfile())
```

#### Cart Slice
Manages shopping cart operations

```javascript
// Get cart items
dispatch(getCart())

// Add to cart
dispatch(addToCart({ productId, quantity }))

// Update item quantity
dispatch(updateCartItem({ productId, quantity }))

// Remove from cart
dispatch(removeFromCart(productId))

// Clear cart
dispatch(clearCart())
```

#### Product Slice
Manages product data

```javascript
// Get all products with filters
dispatch(getProducts({ category, search, minPrice, maxPrice }))

// Get single product details
dispatch(getProductById(productId))

// Get featured products
dispatch(getFeaturedProducts())
```

#### Order Slice
Manages order operations

```javascript
// Create order
dispatch(createOrder(orderData))

// Get user orders
dispatch(getUserOrders())

// Get order details
dispatch(getOrderById(orderId))
```

### API Integration

The app uses Axios with automatic token injection:

```javascript
// In utils/api.js
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
})

// Token is automatically added to all requests
// 401 responses redirect to login
```

### Tailwind CSS

Custom colors defined in `tailwind.config.js`:
- Primary: `#3b82f6` (Blue)
- Secondary: `#10b981` (Green)
- Danger: `#ef4444` (Red)
- Warning: `#f59e0b` (Amber)

## Pages Overview

### Home Page
- Hero section with call-to-action
- Featured products grid
- Feature highlights

### Shop Page
- Product grid with filtering
- Search functionality
- Category, price range filters
- Mobile-responsive filters

### Product Detail Page
- Product images and details
- Price and stock information
- Add to cart functionality
- Ratings and reviews section

### Cart Page
- Display cart items
- Modify quantities
- Remove items
- Order summary with totals
- Checkout button

### Checkout Page
- Shipping information form
- Payment method selection
- Order preview
- Place order button

### Login/Register Pages
- Form validation
- Error handling
- Redirect on success

### Orders Page
- List of user's orders
- Order status display
- Order details link

### Admin Dashboard
- Overview tab with statistics
- Charts for sales analytics
- Product management tab
- Order management tab
- User management tab

## Available Routes

```
/                    - Home page
/shop               - Products list
/product/:id        - Product details
/cart               - Shopping cart
/checkout           - Checkout page
/login              - Login page
/register           - Register page
/orders             - User orders
/admin              - Admin dashboard
```

## Stripe Integration

### Setup Steps

1. Create a [Stripe](https://stripe.com) account
2. Get your **Publishable Key** (starts with `pk_`)
3. Add to `.env`:
   ```env
   REACT_APP_STRIPE_PUBLIC_KEY=pk_test_your_key
   ```

### Payment Flow

1. User proceeds to checkout
2. Create payment intent on backend
3. User enters card details (handled by Stripe)
4. Confirm payment
5. Order created and confirmed

## Running in Development

### Start Development Server

```bash
npm start
```

The app will:
- Open in browser at `http://localhost:3000`
- Hot reload on file changes
- Show errors in browser console

### Build for Production

```bash
npm run build
```

Creates optimized build in `build/` folder

### Test

```bash
npm test
```

Runs Jest tests

## Common Tasks

### Update API URL
Edit `.env`:
```env
REACT_APP_API_URL=http://your-api-url:port/api
```

### Add New Page

1. Create file in `src/pages/NewPage.js`
2. Add route in `src/App.js`:
```javascript
<Route path="/new-page" element={<NewPage />} />
```
3. Update navigation as needed

### Add Redux Slice

1. Create file in `src/redux/slices/newSlice.js`
2. Export reducer
3. Add to store in `src/redux/store.js`

### Style with Tailwind

```jsx
<div className="bg-primary text-white px-4 py-2 rounded-md hover:bg-blue-600">
  Styled Button
</div>
```

## Debugging

### React Developer Tools
- Install [React DevTools](https://chrome.google.com/webstore) extension
- Inspect components, props, and state

### Redux DevTools
- Install [Redux DevTools](https://chrome.google.com/webstore) extension
- Monitor state changes and actions

### Network Tab
- Open DevTools (F12)
- Go to Network tab
- Check API requests and responses

### Console Errors
- Check browser console (F12)
- React and Redux will show helpful errors

## Troubleshooting

### API Connection Failed
- Ensure backend is running on `http://localhost:5000`
- Check `REACT_APP_API_URL` in `.env`
- Verify CORS is enabled on backend

### Module Not Found
- Clear node_modules: `rm -rf node_modules`
- Reinstall: `npm install`
- Clear cache: `npm cache clean --force`

### Port 3000 Already in Use

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

### Tailwind Styles Not Applied
- Check style imports in `src/index.js`
- Verify file paths in `tailwind.config.js`
- Rebuild: `npm run build`

### Redux State Not Updating
- Check Redux DevTools
- Verify reducer syntax
- Check dispatch calls

## Environment Variables Reference

```env
# Required
REACT_APP_API_URL=http://localhost:5000/api

# Optional (for Stripe)
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_your_key

# Custom (can add more as needed)
REACT_APP_CUSTOM_VAR=value
```

## Production Deployment

### Before Deploying

1. Build the app: `npm run build`
2. Test build locally: `npm install -g serve && serve -s build`
3. Update `.env` with production API URL
4. Remove test data
5. Test all features

### Deploy Options

- **Vercel** - `vercel deploy`
- **Netlify** - Drag and drop `build/` folder or use CLI
- **AWS S3** - Upload `build/` folder
- **Heroku** - Use buildpack or custom server

## Additional Resources

- [React Documentation](https://react.dev/)
- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [React Router Docs](https://reactrouter.com/)
- [Axios Documentation](https://axios-http.com/)
- [Stripe React Documentation](https://stripe.com/docs/stripe-js/react)

## Support

For issues:
1. Check the error message
2. Review console for detailed errors
3. Verify `.env` configuration
4. Check that backend is running
5. Clear browser cache and restart dev server

For more help, refer to the main [README.md](../README.md)
