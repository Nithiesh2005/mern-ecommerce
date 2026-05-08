const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Product = require('./models/Product');
const sampleProducts = require('./data/sampleProducts');

dotenv.config();

const importData = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(sampleProducts);
    console.log('Sample products imported successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error importing sample products:', error.message);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    console.log('Sample products deleted successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error deleting sample products:', error.message);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
