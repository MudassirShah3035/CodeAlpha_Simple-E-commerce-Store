import React from "react";
import { Link } from "react-router-dom";

const Terms = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">

      {/* Navbar */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link
            to="/"
            className="text-2xl font-bold tracking-tight"
          >
            Nexora
          </Link>

          <Link
            to="/signup"
            className="text-sm font-medium text-gray-600 hover:text-black transition"
          >
            Back to Sign Up
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-black text-white">
        <div className="max-w-5xl mx-auto px-6 py-20 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-4">
            Legal
          </p>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Terms & Conditions
          </h1>

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Please read these terms carefully before using Nexora.
            By using our website, you agree to these terms.
          </p>

          <p className="mt-6 text-sm text-gray-500">
            Last updated: August 13, 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-14">

        <div className="grid lg:grid-cols-[220px_1fr] gap-12">

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-8 bg-white rounded-2xl border border-gray-200 p-5">
              <p className="text-xs uppercase tracking-wider text-gray-400 mb-4">
                Contents
              </p>

              <div className="space-y-3 text-sm">
                <a href="#acceptance" className="block hover:text-gray-500">
                  Acceptance
                </a>

                <a href="#accounts" className="block hover:text-gray-500">
                  User Accounts
                </a>

                <a href="#products" className="block hover:text-gray-500">
                  Products
                </a>

                <a href="#orders" className="block hover:text-gray-500">
                  Orders
                </a>

                <a href="#payments" className="block hover:text-gray-500">
                  Payments
                </a>

                <a href="#returns" className="block hover:text-gray-500">
                  Returns
                </a>

                <a href="#prohibited" className="block hover:text-gray-500">
                  Prohibited Activities
                </a>

                <a href="#intellectual" className="block hover:text-gray-500">
                  Intellectual Property
                </a>

                <a href="#changes" className="block hover:text-gray-500">
                  Changes
                </a>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <article className="bg-white rounded-3xl border border-gray-200 p-7 md:p-12 shadow-sm">

            <section id="acceptance" className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                01
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Acceptance of Terms
              </h2>

              <p className="text-gray-600 leading-8">
                By accessing, browsing, creating an account, or purchasing
                products through Nexora, you agree to comply with these
                Terms & Conditions and all applicable policies.
              </p>
            </section>

            <section id="accounts" className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                02
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                User Accounts
              </h2>

              <p className="text-gray-600 leading-8 mb-5">
                Some features of Nexora require you to create an account.
                You are responsible for providing accurate information and
                keeping your account credentials secure.
              </p>

              <ul className="space-y-3 text-gray-600">
                <li>• Provide accurate account information.</li>
                <li>• Keep your password confidential.</li>
                <li>• Do not share your account with unauthorized users.</li>
                <li>• Notify us about unauthorized account activity.</li>
              </ul>
            </section>

            <section id="products" className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                03
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Products & Information
              </h2>

              <p className="text-gray-600 leading-8">
                We make reasonable efforts to ensure that product names,
                descriptions, images, prices, and availability are accurate.
                However, information may occasionally contain errors or
                become outdated.
              </p>
            </section>

            <section id="orders" className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                04
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Orders
              </h2>

              <p className="text-gray-600 leading-8 mb-5">
                When you place an order through Nexora, you are requesting
                to purchase the selected products. We reserve the right to
                accept, reject, or cancel an order when necessary.
              </p>

              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
                <p className="text-sm text-gray-600 leading-7">
                  Orders may be cancelled because of product availability,
                  pricing errors, technical problems, or other unforeseen
                  circumstances.
                </p>
              </div>
            </section>

            <section id="payments" className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                05
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Pricing & Payments
              </h2>

              <p className="text-gray-600 leading-8">
                Product prices displayed on Nexora may change without prior
                notice. You agree to provide accurate payment information
                when completing a purchase.
              </p>
            </section>

            <section id="returns" className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                06
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Returns & Refunds
              </h2>

              <p className="text-gray-600 leading-8">
                Returns and refunds are subject to Nexora's applicable return
                policy. Products must meet the conditions specified by our
                return policy to qualify for a refund or replacement.
              </p>
            </section>

            <section id="prohibited" className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                07
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Prohibited Activities
              </h2>

              <p className="text-gray-600 leading-8 mb-5">
                Users must not use Nexora for unlawful or unauthorized
                activities.
              </p>

              <ul className="space-y-3 text-gray-600">
                <li>• Attempting unauthorized access to our systems.</li>
                <li>• Providing false or misleading information.</li>
                <li>• Interfering with website functionality.</li>
                <li>• Abusing or disrupting our services.</li>
                <li>• Reproducing website content without permission.</li>
              </ul>
            </section>

            <section id="intellectual" className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                08
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Intellectual Property
              </h2>

              <p className="text-gray-600 leading-8">
                Nexora's logo, branding, designs, text, graphics, images,
                software, and other website content are protected by
                applicable intellectual property laws.
              </p>
            </section>

            <section className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                09
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Third-Party Services
              </h2>

              <p className="text-gray-600 leading-8">
                Nexora may use third-party services for payments, email,
                cloud storage, analytics, shipping, and other functionality.
                These services may have their own terms and policies.
              </p>
            </section>

            <section className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                10
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Limitation of Liability
              </h2>

              <p className="text-gray-600 leading-8">
                Nexora provides its website and services on an
                "as available" basis. To the extent permitted by applicable
                law, Nexora is not responsible for losses caused by
                circumstances outside our reasonable control.
              </p>
            </section>

            <section id="changes" className="mb-4">
              <span className="text-sm font-semibold text-gray-400">
                11
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Changes to These Terms
              </h2>

              <p className="text-gray-600 leading-8">
                We may update these Terms & Conditions from time to time.
                Updated terms will be published on this page with a revised
                last-updated date.
              </p>
            </section>

          </article>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-sm text-gray-500">
            © 2026 Nexora. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <Link
              to="/privacy-policy"
              className="text-gray-500 hover:text-black"
            >
              Privacy Policy
            </Link>

            <Link
              to="/"
              className="text-gray-500 hover:text-black"
            >
              Home
            </Link>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Terms;