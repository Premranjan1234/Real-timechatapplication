const mongoose = require('mongoose');
const { DB_NAME } = require('../utils/appConstants');

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect('mongodb+srv://rprem8955_db_user:9yw3wNnxY1m6bi02@cluster0.zfrm9b9.mongodb.net/livechatapplication');
    console.log(`✅ MongoDB connected: ${connectionInstance.connection.host}`);
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error);
    process.exit(1);
  }
};

module.exports = connectDB;
