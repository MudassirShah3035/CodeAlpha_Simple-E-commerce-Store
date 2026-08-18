const mongoose = require('mongoose')

const connectDB = async ()=>{
  try {
    await mongoose.connect(process.env.MONGODB_URL)
    console.log('DataBase successfully connected')
  } catch (error) {
    console.log('Data base error')
  }
}

module.exports = connectDB