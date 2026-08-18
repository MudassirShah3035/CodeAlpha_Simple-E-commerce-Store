import React from "react";
import Navbar from "../components/Navbar";
import { IoArrowForward, IoFlash } from "react-icons/io5";
import Footer from "../components/Footer";
import hero from '../assets/hero.png'
import Product from "../components/Product";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main>
        <section className="bg-[#112236] m-8 rounded-3xl text-white">
          <div className="max-w-6xl mx-auto sm:px-6 lg:px-8">
            <div className="min-h-[500px] md:min-h-150 grid md:grid-cols-2 items-center gap-10 py-16 md:py-20">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full text-sm text-gray-200 mb-6">
                  <IoFlash className="text-orange-400" />
                  New Collection 2026
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                  Shop Smart.
                  <span className="block text-sky-400">Live Better.</span>
                </h1>

                <p className="mt-6 text-gray-300 text-base sm:text-lg leading-relaxed max-w-lg">
                  Discover premium products, exclusive deals, and everything
                  you need in one place. Welcome to the future of online
                  shopping.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <button className="flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-400 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 hover:scale-[1.02] cursor-pointer" onClick={()=>navigate('/shop')}>
                    Shop Now
                    <IoArrowForward />
                  </button>
                </div>
              </div>
              <div className="relative flex justify-center items-center">
                <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-sky-500/20 rounded-full blur-3xl"></div>
                <div
                  className="relative w-full max-w-md h-[350px] sm:h-[430px]
                  rounded-3xl
                  bg-gradient-to-br from-white/10 to-white/5
                  border border-white/10
                  flex items-center justify-center
                  overflow-hidden">
                  <div className="text-center">
                      <span className="text-7xl sm:text-8xl">
                        <img src={hero} alt="" />
                      </span>
                    <p className="mt-6 text-gray-300 text-sm">
                      Premium Products
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


 
        <section className="py-16 md:py-20 bg-white">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

<Product />

          </div>

        </section>


        {/* ================= WHY NEXORA ================= */}
        <section className="py-16 md:py-20 bg-gray-50">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center mb-12">

              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Why Shop With Nexora?
              </h2>

              <p className="text-gray-500 mt-3">
                Everything you need for a better shopping experience.
              </p>

            </div>


            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {[
                {
                  icon: "🚚",
                  title: "Fast Delivery",
                  text: "Quick and reliable delivery to your doorstep."
                },
                {
                  icon: "🔒",
                  title: "Secure Payment",
                  text: "Your payments and information are protected."
                },
                {
                  icon: "⭐",
                  title: "Quality Products",
                  text: "We carefully select products for our customers."
                },
                {
                  icon: "💬",
                  title: "24/7 Support",
                  text: "Our support team is always ready to help."
                }
              ].map((item) => (

                <div
                  key={item.title}
                  className="bg-white p-6 rounded-2xl
                  border border-gray-100
                  text-center
                  hover:-translate-y-1
                  hover:shadow-lg
                  transition-all duration-300"
                >

                  <div className="text-4xl">
                    {item.icon}
                  </div>

                  <h3 className="font-bold text-gray-900 mt-4">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                    {item.text}
                  </p>

                </div>

              ))}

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

      </main>
      
            <Footer />
    </div>
  );
};

export default Home;