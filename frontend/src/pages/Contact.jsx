import React from "react";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-[#112236] m-4 sm:m-6 lg:m-8 rounded-3xl text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-sky-400 text-sm sm:text-base font-semibold uppercase tracking-widest mb-4">
              Get In Touch
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Contact Us
            </h1>

            <p className="mt-5 text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl">
              Have a question, suggestion, or need help? Get in touch with
              the Nexora team. We are always happy to hear from you.
            </p>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-1 space-y-5">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <MdEmail className="text-2xl" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#112236]">
                Email Us
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Send us an email and we will get back to you as soon as
                possible.
              </p>

              <p className="mt-4 text-sm font-semibold text-sky-600">
                support@nexora.com
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <MdPhone className="text-2xl" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#112236]">
                Call Us
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Our support team is ready to help with your questions.
              </p>

              <p className="mt-4 text-sm font-semibold text-sky-600">
                +92 300 1234567
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <MdLocationOn className="text-2xl" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#112236]">
                Our Location
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Visit us or contact our team online for assistance.
              </p>

              <p className="mt-4 text-sm font-semibold text-sky-600">
                Islamabad, Pakistan
              </p>
            </div>

            <div className="bg-[#112236] rounded-2xl p-6 text-white">
              <h3 className="text-lg font-bold">
                Follow Us
              </h3>

              <p className="mt-2 text-sm text-gray-300">
                Stay connected with Nexora on social media.
              </p>

              <div className="flex items-center gap-3 mt-5">
                <button
                  type="button"
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-sky-600 transition cursor-pointer"
                >
                  <FaFacebookF />
                </button>

                <button
                  type="button"
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-sky-600 transition cursor-pointer"
                >
                  <FaInstagram />
                </button>

                <button
                  type="button"
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-sky-600 transition cursor-pointer"
                >
                  <FaLinkedinIn />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8 lg:p-10">
            <div className="mb-7">
              <p className="text-sky-600 text-sm font-semibold uppercase tracking-wider">
                Send A Message
              </p>

              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#112236]">
                We'd Love To Hear From You
              </h2>

              <p className="mt-2 text-sm sm:text-base text-gray-500">
                Fill out the form below and our team will contact you.
              </p>
            </div>

            <form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-[#112236] mb-2">
                    Your Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#112236] mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#112236] mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="What is your message about?"
                  className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#112236] mb-2">
                  Message
                </label>

                <textarea
                  rows="6"
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 outline-none resize-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#112236] text-white font-semibold hover:bg-sky-600 active:scale-[0.98] transition-all duration-300 cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;