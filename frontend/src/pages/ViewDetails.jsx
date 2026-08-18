import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthDataContext } from "../context/AuthContext";
import { CartDataContext } from "../context/CartContext";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaArrowLeft, FaCartPlus, FaMinus, FaPlus } from "react-icons/fa6";

const ViewDetails = () => {
  const { id } = useParams();
  const { serverUrl } = useContext(AuthDataContext);
  const { addToCart } = useContext(CartDataContext);
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);

  const getProductDetails = async () => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/products/product/${id}`
      );

      setProduct(result.data.product);
    } catch (error) {
      console.log("GET PRODUCT DETAILS ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProductDetails();
  }, [id]);

  const handleAddToCart = async () => {
    if (!product?._id) {
      return;
    }

    try {
      setAddingToCart(true);

      const result = await addToCart(product._id, quantity);

      if (result?.success) {
        console.log("Product added to cart successfully");
      }
    } catch (error) {
      console.log("ADD TO CART ERROR:", error);
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <div className="min-h-[70vh] flex items-center justify-center">
          <div className="text-center">
            <div className="w-10 h-10 mx-auto border-4 border-gray-200 border-t-sky-600 rounded-full animate-spin"></div>

            <p className="mt-4 text-gray-500 font-medium">
              Loading product...
            </p>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <div className="min-h-[70vh] flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 text-center max-w-md w-full">
            <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center text-3xl">
              🛍️
            </div>

            <h2 className="mt-5 text-2xl font-bold text-[#112236]">
              Product Not Found
            </h2>

            <p className="mt-2 text-gray-500">
              The product you are looking for does not exist or has been
              removed.
            </p>

            <button
              type="button"
              onClick={() => navigate("/shop")}
              className="mt-6 px-6 py-3 rounded-xl bg-[#112236] text-white font-semibold hover:bg-sky-600 transition-all cursor-pointer"
            >
              Back to Shop
            </button>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  const productImage = Array.isArray(product.image)
    ? product.image[0]
    : product.image;

  const totalPrice = Number(product.price || 0) * quantity;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-[#112236] font-medium mb-6 transition-colors cursor-pointer"
        >
          <FaArrowLeft className="text-sm" />
          Back to Shop
        </button>

        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="bg-gray-100 min-h-[350px] sm:min-h-[500px] lg:min-h-[600px]">
              {productImage ? (
                <img
                  src={productImage}
                  alt={product.name}
                  className="w-full h-full min-h-[350px] sm:min-h-[500px] lg:min-h-[600px] object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[350px] flex items-center justify-center text-gray-400">
                  No Image Available
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex px-3 py-1 rounded-full bg-sky-50 text-sky-600 text-xs font-bold uppercase tracking-wider">
                  Featured
                </span>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    Number(product.stock) > 0
                      ? "bg-green-50 text-green-600"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {Number(product.stock) > 0
                    ? `Stock: ${product.stock}`
                    : "Out of Stock"}
                </span>
              </div>

              <p className="mt-6 text-sm uppercase tracking-widest font-semibold text-sky-600">
                Product
              </p>

              <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#112236] leading-tight">
                {product.name}
              </h1>

              <div className="mt-5">
                <span className="text-3xl sm:text-4xl font-bold text-sky-600">
                  ${Number(product.price || 0).toLocaleString()}
                </span>
              </div>

              <div className="mt-6 border-t border-gray-200 pt-6">
                <h2 className="text-lg font-bold text-[#112236]">
                  Product Description
                </h2>

                <p className="mt-3 text-gray-600 leading-relaxed">
                  {product.description ||
                    "No description is available for this product."}
                </p>
              </div>

              {Number(product.stock) > 0 && (
                <div className="mt-7">
                  <p className="text-sm font-semibold text-gray-600 mb-3">
                    Quantity
                  </p>

                  <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden w-fit">
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((prev) => Math.max(1, prev - 1))
                      }
                      disabled={quantity <= 1}
                      className="w-11 h-11 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                    >
                      <FaMinus className="text-xs" />
                    </button>

                    <span className="w-14 h-11 flex items-center justify-center border-x border-gray-200 font-semibold text-[#112236]">
                      {quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((prev) =>
                          Math.min(Number(product.stock), prev + 1)
                        )
                      }
                      disabled={quantity >= Number(product.stock)}
                      className="w-11 h-11 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                    >
                      <FaPlus className="text-xs" />
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-7 p-4 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-500">
                  Total
                </span>

                <span className="text-xl font-bold text-[#112236]">
                  ${totalPrice.toLocaleString()}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={
                  Number(product.stock) <= 0 || addingToCart
                }
                className="mt-5 w-full py-3.5 rounded-xl bg-[#112236] text-white font-semibold flex items-center justify-center gap-2 hover:bg-sky-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
              >
                <FaCartPlus />

                {addingToCart
                  ? "Adding..."
                  : Number(product.stock) > 0
                  ? "Add to Cart"
                  : "Out of Stock"}
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ViewDetails;