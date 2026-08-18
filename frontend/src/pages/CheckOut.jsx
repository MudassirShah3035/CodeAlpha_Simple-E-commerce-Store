import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CartDataContext } from "../context/CartContext";
import { FaCheckCircle, FaArrowLeft } from "react-icons/fa";

const CheckOut = () => {
  const { cartData, setCartData } = useContext(CartDataContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    paymentMethod: "Cash on Delivery",
  });

  const [confirmed, setConfirmed] = useState(false);

  const items = cartData?.items || [];

  const totalPrice = items.reduce(
    (total, item) =>
      total + Number(item.price || item.product?.price || 0) * item.quantity,
    0
  );

  const totalItems = items.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleConfirmOrder = (e) => {
    e.preventDefault();

    if (items.length === 0) {
      return;
    }

    setCartData({
      ...cartData,
      items: [],
    });

    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <main className="min-h-[70vh] flex items-center justify-center px-4 py-12">
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8 sm:p-12 max-w-lg w-full text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-green-50 flex items-center justify-center">
              <FaCheckCircle className="text-5xl text-green-500" />
            </div>

            <h1 className="mt-6 text-3xl sm:text-4xl font-bold text-[#112236]">
              Order Confirmed!
            </h1>

            <p className="mt-3 text-gray-500 leading-relaxed">
              Thank you for your order. Your order has been successfully
              confirmed.
            </p>

            <p className="mt-2 text-sm text-gray-400">
              We will contact you shortly for confirmation.
            </p>

            <button
              type="button"
              onClick={() => navigate("/shop")}
              className="mt-7 w-full py-3.5 rounded-xl bg-[#112236] text-white font-semibold hover:bg-sky-600 transition-all duration-300 cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <main className="min-h-[70vh] flex items-center justify-center px-4 py-12">
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8 text-center max-w-md w-full">
            <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center text-3xl">
              🛒
            </div>

            <h1 className="mt-5 text-2xl font-bold text-[#112236]">
              Your Cart is Empty
            </h1>

            <p className="mt-2 text-gray-500">
              Add some products to your cart before checking out.
            </p>

            <button
              type="button"
              onClick={() => navigate("/shop")}
              className="mt-6 px-6 py-3 rounded-xl bg-[#112236] text-white font-semibold hover:bg-sky-600 transition-all cursor-pointer"
            >
              Go to Shop
            </button>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <button
          type="button"
          onClick={() => navigate("/cart")}
          className="flex items-center gap-2 text-gray-600 hover:text-[#112236] font-medium mb-6 transition-colors cursor-pointer"
        >
          <FaArrowLeft className="text-sm" />
          Back to Cart
        </button>

        <div className="mb-8">
          <p className="text-sky-600 text-sm font-semibold uppercase tracking-wider">
            Checkout
          </p>

          <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-[#112236]">
            Complete Your Order
          </h1>

          <p className="mt-2 text-gray-500">
            Enter your information to confirm your order.
          </p>
        </div>

        <form
          onSubmit={handleConfirmOrder}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#112236]">
              Customer Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="03XX-XXXXXXX"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter your city"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Complete Address
                </label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="House number, street, area..."
                  rows="4"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none resize-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Postal Code
                </label>

                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  placeholder="44000"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
                />
              </div>
            </div>

            <div className="mt-8 pt-7 border-t border-gray-200">
              <h2 className="text-xl font-bold text-[#112236]">
                Payment Method
              </h2>

              <div className="mt-5">
                <label className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 cursor-pointer hover:border-sky-400 transition">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={
                      formData.paymentMethod === "Cash on Delivery"
                    }
                    onChange={handleChange}
                    className="w-4 h-4 accent-sky-600"
                  />

                  <div>
                    <p className="font-semibold text-[#112236]">
                      Cash on Delivery
                    </p>

                    <p className="text-sm text-gray-500">
                      Pay when your order is delivered.
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8 h-fit lg:sticky lg:top-24">
            <h2 className="text-xl font-bold text-[#112236]">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4 max-h-80 overflow-y-auto">
              {items.map((item) => {
                const price = Number(
                  item.price || item.product?.price || 0
                );

                const image = Array.isArray(
                  item.product?.image || item.image
                )
                  ? (item.product?.image || item.image)[0]
                  : item.product?.image || item.image;

                return (
                  <div
                    key={item.product?._id || item.product}
                    className="flex gap-3"
                  >
                    <div className="w-16 h-16 rounded-xl bg-gray-100 overflow-hidden shrink-0">
                      {image && (
                        <img
                          src={image}
                          alt={item.name || item.product?.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[#112236] truncate">
                        {item.name || item.product?.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        Quantity: {item.quantity}
                      </p>

                      <p className="text-sm font-semibold text-sky-600 mt-1">
                        ${price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-gray-200 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Items</span>

                <span className="font-semibold text-[#112236]">
                  {totalItems}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Shipping</span>

                <span className="font-semibold text-green-600">
                  Free
                </span>
              </div>

              <div className="pt-3 border-t border-gray-200 flex items-center justify-between">
                <span className="text-lg font-bold text-[#112236]">
                  Total
                </span>

                <span className="text-2xl font-bold text-sky-600">
                  ${totalPrice.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full py-3.5 rounded-xl bg-[#112236] text-white font-semibold hover:bg-sky-600 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              Confirm Order
            </button>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
};

export default CheckOut;