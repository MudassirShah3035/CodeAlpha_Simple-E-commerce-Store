import React, { useContext } from "react";
import { ProductDataContext } from "../context/ProductContext";
import axios from "axios";
import { AuthDataContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { CartDataContext } from "../context/CartContext";

const Product = ({ isDashboard = false }) => {
  const { serverUrl } = useContext(AuthDataContext);
  const { productData, myProducts } = useContext(ProductDataContext);
  const { cartData, setCartData, addToCart } = useContext(CartDataContext);
  const navigate = useNavigate();
  const products = isDashboard ? myProducts : productData;

  const handleManage = async (productId) => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/products/product/${productId}`,
        { withCredentials: true }
      );

      console.log("Selected Product:", result.data);

      navigate(`/manage-product/${productId}`);
    } catch (error) {
      console.log(
        "Get product error:",
        error.response?.data?.message || error.message
      );
    }
  };

  const handleAddToCart = async (productId, quantity = 1) => {
  try {
    const result = await axios.post(
      `${serverUrl}/api/cart/addtocart`,
      {
        productId,
        quantity,
      },
      {
        withCredentials: true,
      }
    );

    setCartData(result.data.cart);

    return result.data;
  } catch (error) {
    console.log(
      "ADD TO CART ERROR:",
      error.response?.data?.message || error.message
    );

    throw error;
  }
};

  return (
    <section className="w-full bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600 mb-3">
            {isDashboard ? "Your Collection" : "Our Collection"}
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#112236]">
            {isDashboard ? "Your Products" : "Featured Products"}
          </h1>

          <p className="mt-3 text-gray-500 text-sm sm:text-base">
            {isDashboard
              ? "Products you have added to your store."
              : "Carefully selected products just for you."}
          </p>
        </div>

        {products?.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-500">
              {isDashboard
                ? "You haven't added any products yet."
                : "No products available."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {products?.map((product) => (
              <div
                key={product._id}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">

                <div className="relative h-64 sm:h-72 bg-gray-100 overflow-hidden">
                  <img
                    src={
                      Array.isArray(product.image)
                        ? product.image[0]
                        : product.image
                    }
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#112236] text-white text-xs font-semibold">
                    {isDashboard ? "Your Product" : "Featured"}
                  </span>

                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#112236] text-white text-xs font-semibold">
                    Stock: {product.stock}
                  </span>

                </div>

                <div className="p-5">

                  <h3 className="text-lg font-semibold text-[#112236] truncate">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-xl font-bold text-[#112236]">
                    ${product.price}
                  </p>

                  <button
                    onClick={() =>
                      isDashboard
                        ? handleManage(product._id)
                        : handleAddToCart(product._id)
                    }
                    className="w-full mt-5 py-3 rounded-xl bg-[#112236] text-white font-semibold hover:bg-sky-600 transition-colors duration-300 cursor-pointer"
                  >
                    {isDashboard ? "Manage Product" : "Add to Cart"}
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </section>
  );
};

export default Product;