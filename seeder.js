// backend/seeder.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import colors from 'colors';
import User from './src/models/User.js';
import Product from './src/models/Product.js';
import connectDB from './src/config/db.js';
import bcrypt from 'bcryptjs';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();

    const adminPassword = await bcrypt.hash('admin123', 10);
    const adminUser = await User.create({
      name: 'مدير الموقع',
      email: 'admin@example.com',
      password: adminPassword,
      role: 'admin',
    });

    const products = [
      { name: 'موتور مياه 1 حصان', price: 1500, user: adminUser._id },
      { name: 'مضخة ديزل 3 بوصة', price: 2500, user: adminUser._id },
    ];

    await Product.insertMany(products);
    console.log('Data Imported Successfully!'.green.inverse);
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importData();