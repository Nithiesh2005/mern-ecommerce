# MERN E-Commerce Quick Start Guide

Get your MERN e-commerce application running in 10 minutes!

## ⚡ Quick Start (5 minutes)

### Prerequisites
- Node.js installed
- MongoDB running (local or Atlas)
- VS Code or any code editor

### Step 1: Backend Setup (2 minutes)

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev
```

✅ Backend runs on `http://localhost:5000`

### Step 2: Frontend Setup (2 minutes)

Open a new terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm start
```

✅ Frontend opens at `http://localhost:3000`

### Step 3: Test the Application (1 minute)

1. Click "Register" 
2. Create an account
3. Browse products
4. Add items to cart
5. Go to checkout

## 📋 Detailed Setup Guide

For complete setup instructions, see:
- [Backend Setup Guide](./backend/SETUP.md)
- [Frontend Setup Guide](./frontend/SETUP.md)

## 🔑 Key Information

### Default Environment Variables

**Backend (.env)**
```env
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

**Frontend (.env)**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Default Admin Account
- Email: admin@example.com
- Password: admin123

(Note: Create admin manually in database first)

## 🚀 Running Both Servers

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

### Terminal 2 - Frontend
```bash
cd frontend
npm start
```

## 📦 Main Dependencies

### Backend
- Express.js - Web framework
- MongoDB & Mongoose - Database
- JWT - Authentication
- Stripe - Payments
- bcryptjs - Security

### Frontend
- React & React Router - UI & Navigation
- Redux Toolkit - State Management
- Tailwind CSS - Styling
- Axios - HTTP Client
- Recharts - Analytics

## 🧪 Testing the API

Use Postman or cURL:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName":"John",
    "lastName":"Doe",
    "email":"john@example.com",
    "password":"password123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"john@example.com",
    "password":"password123"
  }'

# Get Products
curl http://localhost:5000/api/products
```

## 📱 Application Routes

| Route | Description |
|-------|-------------|
| `/` | Home page |
| `/shop` | Products list |
| `/product/:id` | Product details |
| `/cart` | Shopping cart |
| `/checkout` | Checkout page |
| `/login` | Login |
| `/register` | Registration |
| `/orders` | User orders |
| `/admin` | Admin dashboard |

## 🎛️ Admin Features

Access admin dashboard at `/admin` (requires admin role)

### Features
- Dashboard with statistics
- Product management
- Order management
- User management
- Sales analytics

## ⚙️ Configuration Files

### Backend
- `server.js` - Express app entry point
- `config/db.js` - MongoDB connection
- `config/constants.js` - App constants
- `.env` - Environment variables

### Frontend
- `src/App.js` - Main app component
- `src/index.js` - React entry point
- `tailwind.config.js` - Tailwind config
- `.env` - Environment variables

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check MongoDB is running
mongo

# Clear node_modules and reinstall
rm -rf node_modules
npm install
npm run dev
```

### Frontend won't start
```bash
# Clear cache and reinstall
rm -rf node_modules
npm cache clean --force
npm install
npm start
```

### CORS errors
- Ensure backend is running on port 5000
- Check `REACT_APP_API_URL` in frontend .env
- Backend has CORS enabled

### Database connection failed
- Check MongoDB is running
- Verify `MONGO_URI` in .env is correct
- For MongoDB Atlas, ensure IP is whitelisted

## 🔒 Security Notes

⚠️ **Before Production:**
1. Change `JWT_SECRET` to a strong random string
2. Use MongoDB Atlas instead of local database
3. Enable HTTPS
4. Use real Stripe keys (not test keys)
5. Set `NODE_ENV=production`
6. Add proper error logging

## 📚 Project Structure

```
ecommerce-mern/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── utils/
│   │   └── App.js
│   └── public/
└── README.md
```

## 💡 Next Steps

1. ✅ Get the app running
2. 📖 Read full documentation in main README
3. 🗄️ Set up MongoDB properly
4. 💳 Configure Stripe
5. 🚀 Customize and deploy

## 🤝 Need Help?

- Check [Backend Setup](./backend/SETUP.md)
- Check [Frontend Setup](./frontend/SETUP.md)
- Read [Main README](./README.md)
- Review error messages in console

## 📞 Support

For detailed help on specific topics:
- Backend: `./backend/SETUP.md`
- Frontend: `./frontend/SETUP.md`
- Full docs: `./README.md`

---

**Happy coding! 🎉**

If you encounter any issues, check the detailed setup guides or the main README.
