const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect('mongodb://127.0.0.1:27017/bookstore');
    console.log(`MongoDB Connected`);
  } catch (error) {
    console.error(`Error in MongoDB connection`);
    process.exit(1);
  }
};

module.exports = connectDB;
