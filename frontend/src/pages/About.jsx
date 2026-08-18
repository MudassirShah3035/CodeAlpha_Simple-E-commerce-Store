import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-[#112236] m-4 sm:m-6 lg:m-8 rounded-3xl text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-sky-400 text-sm sm:text-base font-semibold uppercase tracking-widest mb-4">
              About Nexora
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              We Make Shopping Simple
            </h1>

            <p className="mt-5 text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl">
              Welcome to Nexora, your modern online shopping destination.
              We bring quality products, simple browsing, and a smooth
              shopping experience together in one place.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <p className="text-sky-600 text-sm font-semibold uppercase tracking-wider">
              Who We Are
            </p>

            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#112236]">
              Your Trusted Online Store
            </h2>

            <p className="mt-5 text-gray-600 text-sm sm:text-base leading-7">
              Nexora is built to provide customers with an easy and reliable
              way to discover and purchase products online. Our goal is to
              make every part of the shopping journey simple, from finding
              products to adding them to your cart and completing your order.
            </p>

            <p className="mt-4 text-gray-600 text-sm sm:text-base leading-7">
              We focus on a clean interface, useful product information, and
              a smooth experience across desktop, tablet, and mobile devices.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-7">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center text-2xl">
                🛍️
              </div>

              <h3 className="mt-5 text-lg sm:text-xl font-bold text-[#112236]">
                Quality Products
              </h3>

              <p className="mt-2 text-sm text-gray-500 leading-6">
                Discover products selected with quality and value in mind.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-7">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center text-2xl">
                ⚡
              </div>

              <h3 className="mt-5 text-lg sm:text-xl font-bold text-[#112236]">
                Easy Shopping
              </h3>

              <p className="mt-2 text-sm text-gray-500 leading-6">
                Browse, select, and manage your shopping experience with ease.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-7">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center text-2xl">
                📱
              </div>

              <h3 className="mt-5 text-lg sm:text-xl font-bold text-[#112236]">
                Responsive
              </h3>

              <p className="mt-2 text-sm text-gray-500 leading-6">
                Enjoy a consistent shopping experience on every device.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-7">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center text-2xl">
                🔒
              </div>

              <h3 className="mt-5 text-lg sm:text-xl font-bold text-[#112236]">
                Secure
              </h3>

              <p className="mt-2 text-sm text-gray-500 leading-6">
                We aim to provide a safe and dependable online experience.
              </p>
            </div>
          </div>
        </div>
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

export default About;