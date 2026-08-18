const express = require('express')
const {createProduct, getAllProducts, getProductById, updateProductById, deleteProduct, getMyProducts, getAdminDashborad} = require('../controllers/productcontroller.js')
const multer = require('../middlewares/multer.js');
const isAuth = require('../middlewares/isAuthmiddleware.js')

const productRouter = express.Router();

productRouter.post('/create-product', isAuth, multer.single("image"), createProduct);
productRouter.get('/all-products', getAllProducts);
productRouter.get('/product/:id', getProductById);
productRouter.put('/update-product/:productId',multer.single("image"), updateProductById);
productRouter.delete('/delete-product/:id', deleteProduct);
productRouter.get('/my-products', isAuth, getMyProducts);
productRouter.get('/admin-dashborad', isAuth, getAdminDashborad);

module.exports = productRouter;