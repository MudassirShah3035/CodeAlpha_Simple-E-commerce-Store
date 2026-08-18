const express = require("express");

const {
  addToCart,
  getCart,
  updateQuantity,
  removeProduct,
} = require("../controllers/cartcontroller");

const isAuth = require("../middlewares/isAuthmiddleware");

const cartRouter = express.Router();

cartRouter.post("/addtocart", isAuth, addToCart);
cartRouter.get("/getcart", isAuth, getCart);
cartRouter.put("/update", isAuth, updateQuantity);
cartRouter.delete("/delete/:productId", isAuth, removeProduct);

module.exports = cartRouter;