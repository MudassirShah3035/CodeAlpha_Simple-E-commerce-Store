const uploadOnCloudinary = require('../config/cloudinary.js');
const Product = require('../models/productmodel.js');

const createProduct = async (req, res) => {
  try {
    const { name, description, price, stock} = req.body;

    if (!name || !description || !price || !stock) {
      return res.status(400).json({
        message: 'Fill all the requirements'
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: 'Product image is required'
      });
    }
    const imageUrl = await uploadOnCloudinary(req.file.path);
    if (!imageUrl) {
      return res.status(500).json({message: 'Image upload failed'});
    }

    const product = await Product.create({
      name,
      description,
      price,
      image: imageUrl,
      stock,
      createdBy: req.userId,
    });

    return res.status(201).json({
      success: true,
      message: 'Product successfully created',
      product
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();

    return res.status(200).json({
      success: true,
      message: 'All products accessed',
      products
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Product successfully fetched',
      product
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


const updateProductById = async (req, res) => {
  try {
    const { productId } = req.params;

    console.log("URL Product ID:", productId);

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

    // Update only the fields that were sent

    if (req.body.name !== undefined) {
      product.name = req.body.name;
    }

    if (req.body.description !== undefined) {
      product.description = req.body.description;
    }

    if (req.body.price !== undefined) {
      product.price = req.body.price;
    }

    if (req.body.stock !== undefined) {
      product.stock = req.body.stock;
    }

    // Only update image if a new image was selected

    if (req.file) {
      const image = await uploadOnCloudinary(req.file.path);

      if (!image) {
        return res.status(400).json({
          success: false,
          message: "Image upload failed",
        });
      }

      product.image = image.secure_url;
    }

    const updatedProduct = await product.save();

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });

  } catch (error) {
    console.log("UPDATE PRODUCT ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Product successfully deleted'
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


const getMyProducts = async(req, res) =>{
  try {
    const products = await Product.find({createdBy: req.userId})
    if(!products){
      return res.status(401).json({message : 'Products not found'})
    }
    return res.status(200).json({
      success : true,
      products
    })
  } catch (error) {
    return res.status(500).json({messgae : error.message});
  }
}


const getAdminDashborad = async(req, res) =>{
  try {
    const products = await Product.find({createdBy : req.userId});
    const totalProducts = products.length;
    const totalStock = products.reduce(
      (total, product)=> total + product.stock, 0
    );

    const totalValue = products.reduce(
      (total, product)=> total + product.price * product.stock, 0
     )

     return res.status(200).json({
      success : true,
      totalProducts,
      totalStock,
      totalValue,
      products
     })
  } catch (error) {
    console.log(error)
    return res.status(500).json({message : error.message})
  }
}

module.exports = {createProduct, getAllProducts, getProductById, updateProductById, deleteProduct, getMyProducts, getAdminDashborad};