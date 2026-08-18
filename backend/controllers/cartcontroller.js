const Cart = require("../models/cartmodel");
const Product = require("../models/productmodel");

const addToCart = async (req, res) => {
  try {
    const userId = req.userId;
    const { productId, quantity = 1 } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User is not authenticated",
      });
    }

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const requestedQuantity = Number(quantity);

    if (requestedQuantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1",
      });
    }

    if (Number(product.stock) < requestedQuantity) {
      return res.status(400).json({
        success: false,
        message: "Not enough stock available",
      });
    }

    if (product.price === undefined || product.price === null) {
      return res.status(400).json({
        success: false,
        message: "Product price is missing",
      });
    }

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = new Cart({
        user: userId,
        items: [
          {
            product: product._id,
            name: product.name,
            price: Number(product.price),
            quantity: requestedQuantity,
          },
        ],
      });
    } else {
      await cart.populate("items.product");

      cart.items = cart.items
        .filter((item) => item.product)
        .map((item) => ({
          product: item.product._id,
          name: item.product.name,
          price: Number(item.product.price),
          quantity: Number(item.quantity) || 1,
        }));

      const existingItem = cart.items.find(
        (item) => item.product.toString() === productId
      );

      if (existingItem) {
        const newQuantity =
          Number(existingItem.quantity) + requestedQuantity;

        if (newQuantity > Number(product.stock)) {
          return res.status(400).json({
            success: false,
            message: "Cannot add more than available stock",
          });
        }

        existingItem.quantity = newQuantity;
        existingItem.name = product.name;
        existingItem.price = Number(product.price);
      } else {
        cart.items.push({
          product: product._id,
          name: product.name,
          price: Number(product.price),
          quantity: requestedQuantity,
        });
      }
    }

    await cart.save();

    await cart.populate("items.product");

    return res.status(200).json({
      success: true,
      message: "Product added to cart successfully",
      cart,
    });
  } catch (error) {
    console.log("ADD TO CART ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getCart = async (req, res) => {
  try {
    const userId = req.userId;

    const cart = await Cart.findOne({ user: userId }).populate(
      "items.product"
    );

    if (!cart) {
      return res.status(200).json({
        success: true,
        cart: {
          user: userId,
          items: [],
        },
      });
    }

    return res.status(200).json({
      success: true,
      cart,
    });
  } catch (error) {
    console.log("GET CART ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateQuantity = async (req, res) => {
  try {
    const userId = req.userId;
    const { productId, quantity } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const newQuantity = Number(quantity);

    if (newQuantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1",
      });
    }

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    if (newQuantity > Number(product.stock)) {
      return res.status(400).json({
        success: false,
        message: "Cannot exceed available stock",
      });
    }

    item.quantity = newQuantity;
    item.name = product.name;
    item.price = Number(product.price);

    await cart.save();

    await cart.populate("items.product");

    return res.status(200).json({
      success: true,
      message: "Cart quantity updated",
      cart,
    });
  } catch (error) {
    console.log("UPDATE CART ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const removeProduct = async (req, res) => {
  try {
    const userId = req.userId;
    const { productId } = req.params;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const oldLength = cart.items.length;

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    if (cart.items.length === oldLength) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    await cart.save();

    await cart.populate("items.product");

    return res.status(200).json({
      success: true,
      message: "Product successfully removed",
      cart,
    });
  } catch (error) {
    console.log("REMOVE PRODUCT ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addToCart,
  getCart,
  updateQuantity,
  removeProduct,
};