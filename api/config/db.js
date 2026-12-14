const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('В файле .env не задана переменная MONGODB_URI');
  }
  await mongoose.connect(uri);
  console.log(`MongoDB подключена, база: ${mongoose.connection.name}`);
}

module.exports = connectDB;
