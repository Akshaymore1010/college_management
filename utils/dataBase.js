require('dotenv').config();
const mongoose = require('mongoose');

module.exports = async function connectDatabase() {
  try {

    await mongoose.connect(process.env.DB_URL);
    console.log('Database Connected Successfully...👍');
  } catch (error) {
    console.error(`Error connecting to the database: ${error.message}`);
  }
};