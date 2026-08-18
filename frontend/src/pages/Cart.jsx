import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  MdKeyboardBackspace,
  MdDeleteOutline,
} from "react-icons/md";
import { CartDataContext } from "../context/CartContext";
import { FaMinus, FaPlus } from "react-icons/fa6";
import Navbar from "../components/Navbar";

const Cart = () => {
  const navigate = useNavigate();

  const {
    cartData,
    updateCartQuantity,
    removeProduct,
  } = useContext(CartDataContext);

  const items = cartData?.items || [];

  const totalPrice = items.reduce(
    (total, item) =>
      total +
      Number(item.product?.price || 0) *
        Number(item.quantity || 0),
    0
  );

  const handleRemove = async (productId) => {
    if (!productId) {
      console.log("Product ID is missing");
      return;
    }

    await removeProduct(productId);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
          <div className="min-h-[70px] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className=" flex items-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:text-[#112236] hover:bg-gray-100 transition-all duration-200 cursor-pointer">
              <MdKeyboardBackspace className="text-xl sm:text-2xl" />
              <span className="text-sm sm:text-base font-medium">Back</span>
            </button>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#112236]">
              Shopping Cart
            </h1>
            <div className="w-[65px] sm:w-[80px]" />
          </div>
        </div>
      </div>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 py-6 sm:py-8">
        {items.length === 0 ? (
          <div className="min-h-[60vh] flex items-center justify-center">
            <div
              className=" w-full max-w-md bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 text-center">
              <div
                className=" w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center text-4xl">
                🛒
              </div>

              <h2 className=" text-xl sm:text-2xl font-bold text-[#112236] mt-5">
                Your Cart is Empty
              </h2>

              <p className=" text-sm sm:text-base text-gray-500 mt-2">
                You haven't added any products to your cart yet.
              </p>

              <button
                type="button"
                onClick={() => navigate("/shop")}
                className=" mt-6 w-full py-3 rounded-xl bg-[#112236] text-white font-semibold hover:bg-sky-600 transition-all duration-300 cursor-pointer">
                Continue Shopping
              </button>
            </div>
          </div>
          ) : (
          <div
            className=" grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-6 lg:gap-8 items-start">
            <div className="space-y-4">
              <div
                className=" bg-white rounded-2xl border border-gray-200 shadow-sm px-5 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className=" text-lg sm:text-xl font-bold text-[#112236]">
                      Cart Items
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                      {items.length}{" "}
                      {items.length === 1? "product": "products"}{" "}in your cart
                    </p>
                  </div>
                  <div
                    className=" w-10 h-10 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
                    {items.length}
                  </div>
                </div>
              </div>
              {items.map((item, index) => {
                const product = item.product;
                const productId =
                  product?._id || item.productId || product;
                const productImage =
                  Array.isArray(product?.image)
                    ? product.image[0]
                    : product?.image;
                return (
                  <div
                    key={productId || index}
                    className=" bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5 transition-all duration-200 hover:shadow-md">

                    <div
                      className=" flex flex-col sm:flex-row gap-4 sm:gap-5">
                      <div
                        className=" w-full sm:w-32 md:w-36 lg:w-40 h-52 sm:h-32 md:h-36 flex-shrink-0 bg-gray-100 rounded-xl overflow-hidden">
                        {productImage ? (
                          <img
                            src={productImage}
                            alt={product?.name || "Product"}
                            className=" w-full h-full object-cover hover:scale-105 transition-transform duration-300"/>
                        ) : (
                          <div
                            className=" w-full h-full flex items-center justify-center text-gray-400">
                            No Image
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div
                          className=" flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                          <div className="min-w-0">
                            <p className=" text-xs uppercase tracking-wider font-semibold text-sky-600">
                              Product
                            </p>

                            <h3 className=" text-lg sm:text-xl font-bold text-[#112236] mt-1 break-words">
                              {product?.name || "Product"}
                            </h3>

                            <p className=" text-sm text-gray-500 mt-1">
                               ${Number(product?.price || 0).toLocaleString()}
                            </p>
                          </div>

                          <p className=" text-lg sm:text-xl font-bold text-sky-600">
                            ${(Number(product?.price || 0) * Number(item.quantity || 0)).toLocaleString()}
                          </p>
                        </div>

                        <div className=" mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <span
                              className=" text-sm font-medium text-gray-500">
                              Quantity
                            </span>

                            <div
                              className=" flex items-center border border-gray-200 rounded-xl overflow-hidden">
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(
                                    productId, Math.max(1, Number(item.quantity) - 1)
                                  )}
                                disabled={Number(item.quantity) <= 1}
                                className=" w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transitioncursor-pointer">
                                <FaMinus className="text-xs" />
                              </button>

                              <span className=" w-12 h-10 flex items-center justify-center border-x border-gray-200 text-sm font-semibold text-[#112236]">
                                {item.quantity}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(
                                    productId,
                                    Number(item.quantity) + 1
                                  )
                                }
                                className=" w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition cursor-pointer">
                                <FaPlus className="text-xs" />
                              </button>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              handleRemove(productId)
                            }
                            className=" flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-semibold hover:bg-red-600 hover:text-white transition-all duration-300 cursor-pointer">
                            <MdDeleteOutline className="text-lg" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

            </div>

            <div className=" bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-6 lg:sticky lg:top-24">

              <h2 className=" text-lg sm:text-xl font-bold text-[#112236]">
                Order Summary
              </h2>

              <div className="mt-5 space-y-4">
                <div
                  className="flex items-center justify-betweentext-sm">
                  <span className="text-gray-500">Products</span>
                  <span className="font-medium text-gray-800">{items.length}</span>
                </div>

                <div
                  className="flex items-center justify-betweentext-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-semibold text-gray-800">${totalPrice.toLocaleString()}</span>
                </div>

                <div
                  className=" flex items-center justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className="font-semibold text-green-600">Free</span>
                </div>

                <div
                  className=" border-t border-gray-200 pt-4 flex items-center justify-between">
                  <span className=" text-base sm:text-lg font-bold text-[#112236]">
                    Total
                  </span>

                  <span className=" text-xl sm:text-2xl font-bold text-sky-600">
                    ${totalPrice.toLocaleString()}
                  </span>

                </div>

              </div>

              <button
                type="button"
                onClick={() => navigate("/checkout")}
                className=" w-full mt-6 py-3.5 rounded-xl bg-[#112236] text-white font-semibold hover:bg-sky-600 active:scale-[0.98] transition-all duration-300 cursor-pointer">
                Proceed to Checkout
              </button>

              <button
                type="button"
                onClick={() => navigate("/shop")}
                className=" w-full mt-3 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 hover:text-[#112236] transition-all duration-300 cursor-pointer">
                Continue Shopping
              </button>

            </div>

          </div>

        )}

      </main>

    </div>
  );
};

export default Cart;