import React from 'react'

const Footer = () => {
  return (
    <div>
      <footer className="bg-[#112236] text-white">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

            <div>
              <h2 className="text-2xl font-bold tracking-wider">
                NEXORA
              </h2>

              <p className="text-gray-400 text-sm mt-4 leading-relaxed">
                Your modern destination for quality products,
                exclusive deals, and a better shopping experience.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">
                Quick Links
              </h3>

              <div className="space-y-2 flex flex-col text-sm text-gray-400">
                <a href="/" className="hover:text-white cursor-pointer">Home</a>
                <a href="/shop" className="hover:text-white cursor-pointer">Shop</a>
                <a href="/about" className="hover:text-white cursor-pointer">About</a>
                <a href="/contact" className="hover:text-white cursor-pointer">Contact</a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">
                Customer Service
              </h3>

              <div className="space-y-2 text-sm text-gray-400">
                <p className="hover:text-white cursor-pointer">Contact Us</p>
                <p className="hover:text-white cursor-pointer">Shipping</p>
                <p className="hover:text-white cursor-pointer">Returns</p>
                <p className="hover:text-white cursor-pointer">Privacy Policy</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">
                Stay Connected
              </h3>

              <p className="text-sm text-gray-400">
                Subscribe to receive updates and exclusive offers.
              </p>

            </div>

          </div>

          <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm text-gray-500">
            © 2026 Nexora. All rights reserved.
          </div>

        </div>

      </footer>
    </div>
  )
}

export default Footer
