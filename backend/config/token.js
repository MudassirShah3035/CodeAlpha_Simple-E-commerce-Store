const jwt = require('jsonwebtoken')

const genToken = async (userId) =>{
  try {
    const token = await jwt.sign({userId },process.env.JWT_SECRET,{expiresIn: process.env.EXPIRE_IN})
    return token;
  } catch (error) {
    console.log(error + " Token generate error");
  }
}

module.exports = genToken