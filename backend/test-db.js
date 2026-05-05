require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

async function testDB() {
  try {
    console.log('Connecting to:', process.env.MONGODB_URI);
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected successfully');
    
    const count = await User.countDocuments();
    console.log('User count:', count);
    
    const users = await User.find().limit(5);
    console.log('First 5 users:', users);
    
    process.exit(0);
  } catch (err) {
    console.error('DB Test Error:', err);
    process.exit(1);
  }
}

testDB();
