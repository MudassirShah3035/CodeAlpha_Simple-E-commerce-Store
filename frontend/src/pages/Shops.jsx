import React, { useContext } from "react";
import { ProductDataContext } from "../context/ProductContext";
import { CartDataContext } from "../context/CartContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const Shops = () => {
  const { productData } = useContext(ProductDataContext);
  const { addToCart } = useContext(CartDataContext);
  const navigate = useNavigate();

  const handleViewDetails = (productId) => {
    navigate(`/product/${productId}`);
  };

  const handleAddToCart = async (product) => {
    try {
      await addToCart(product._id, 1);
      alert(`${product.name} added to cart`);
    } catch (error) {
      console.log("SHOP ADD TO CART ERROR:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-[#112236] m-8 rounded-3xl text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-2xl">
            <p className="text-sky-400 text-sm sm:text-base font-semibold uppercase tracking-widest mb-3">
              Explore Our Store
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Shopping Page
            </h1>
            <p className="mt-4 text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed">
              Discover quality products at great prices and find everything you
              need in one place.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-7">
          <div>
            <p className="text-sky-600 text-sm font-semibold uppercase tracking-wider">
              Our Collection
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#112236] mt-1">
              All Products
            </h2>
            <p className="text-gray-500 text-sm sm:text-base mt-2">
              Browse our latest products and choose what you like.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl px-4 py-2 shadow-sm">
            <span className="text-sm text-gray-500">Products: </span>
            <span className="text-sm font-bold text-[#112236]">
              {productData?.length || 0}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {productData?.map((product) => (
            <div
              key={product._id}
              className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative h-60 sm:h-64 bg-gray-100 overflow-hidden">
                <img
                  src={
                    Array.isArray(product.image)
                      ? product.image[0]
                      : product.image
                  }
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#112236] text-white text-xs font-semibold shadow-md">
                  Featured
                </span>

                <span
                  className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold shadow-md border ${
                    Number(product.stock) > 0
                      ? "bg-white text-gray-700 border-gray-100"
                      : "bg-red-50 text-red-600 border-red-100"
                  }`}
                >
                  {Number(product.stock) > 0
                    ? `Stock: ${product.stock}`
                    : "Out of Stock"}
                </span>
              </div>

              <div className="p-4 sm:p-5">
                <p className="text-xs uppercase tracking-wider font-semibold text-sky-600">
                  Product
                </p>

                <h3 className="mt-1 text-lg sm:text-xl font-bold text-[#112236] truncate">
                  {product.name}
                </h3>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xl sm:text-2xl font-bold text-sky-600">
                    ${Number(product.price).toLocaleString()}
                  </span>

                  <span className="text-xs text-gray-400">
                    {Number(product.stock) > 0 ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-5">
                  <button
                    type="button"
                    onClick={() => handleViewDetails(product._id)}
                    className="py-2.5 px-3 rounded-xl border border-gray-200 bg-white text-[#112236] text-sm font-semibold hover:bg-gray-100 transition-all duration-300 cursor-pointer"
                  >
                    View Details
                  </button>

                  <button
                    type="button"
                    disabled={Number(product.stock) <= 0}
                    onClick={() => handleAddToCart(product)}
                    className="py-2.5 px-3 rounded-xl bg-[#112236] text-white text-sm font-semibold hover:bg-sky-600 active:scale-95 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
                  >
                    {Number(product.stock) > 0 ? "Add to Cart" : "Out of Stock"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {(!productData || productData.length === 0) && (
          <div className="min-h-[300px] flex items-center justify-center bg-white rounded-2xl border border-gray-200 mt-6">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-gray-100 flex items-center justify-center text-2xl">
                🛍️
              </div>

              <h3 className="mt-4 text-lg font-bold text-[#112236]">
                No Products Found
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                There are currently no products available.
              </p>
            </div>
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-10 lg:p-12 text-center">
          <p className="text-sky-600 text-sm font-semibold uppercase tracking-wider">
            Our Mission
          </p>

          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#112236]">
            Making Online Shopping Better
          </h2>

          <p className="max-w-3xl mx-auto mt-4 text-gray-500 text-sm sm:text-base leading-7">
            Our mission is to create a convenient and enjoyable shopping
            platform where customers can easily find what they need and
            confidently manage their purchases.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Shops;