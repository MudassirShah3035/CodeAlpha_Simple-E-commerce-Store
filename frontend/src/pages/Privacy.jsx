import React from "react";
import { Link } from "react-router-dom";

const Privacy = () => {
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
            Your Privacy Matters
          </p>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Privacy Policy
          </h1>

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Learn how Nexora collects, uses, and protects your information.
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
                <a href="#collect" className="block hover:text-gray-500">
                  Information We Collect
                </a>

                <a href="#use" className="block hover:text-gray-500">
                  How We Use Information
                </a>

                <a href="#cookies" className="block hover:text-gray-500">
                  Cookies
                </a>

                <a href="#third-party" className="block hover:text-gray-500">
                  Third-Party Services
                </a>

                <a href="#security" className="block hover:text-gray-500">
                  Data Security
                </a>

                <a href="#rights" className="block hover:text-gray-500">
                  Privacy Rights
                </a>

                <a href="#changes" className="block hover:text-gray-500">
                  Changes
                </a>
              </div>
            </div>
          </aside>

          {/* Content */}
          <article className="bg-white rounded-3xl border border-gray-200 p-7 md:p-12 shadow-sm">

            <section id="collect" className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                01
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Information We Collect
              </h2>

              <p className="text-gray-600 leading-8 mb-6">
                When you use Nexora, we may collect information that helps
                us provide and improve our services.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">

                <div className="border border-gray-200 rounded-2xl p-5">
                  <h3 className="font-semibold mb-2">
                    Account Information
                  </h3>

                  <p className="text-sm text-gray-500 leading-6">
                    Name, email address, phone number, password, and account
                    preferences.
                  </p>
                </div>

                <div className="border border-gray-200 rounded-2xl p-5">
                  <h3 className="font-semibold mb-2">
                    Order Information
                  </h3>

                  <p className="text-sm text-gray-500 leading-6">
                    Shipping details, products purchased, order information,
                    and delivery information.
                  </p>
                </div>

                <div className="border border-gray-200 rounded-2xl p-5">
                  <h3 className="font-semibold mb-2">
                    Technical Information
                  </h3>

                  <p className="text-sm text-gray-500 leading-6">
                    Browser type, device type, operating system, and website
                    interaction information.
                  </p>
                </div>

                <div className="border border-gray-200 rounded-2xl p-5">
                  <h3 className="font-semibold mb-2">
                    Usage Information
                  </h3>

                  <p className="text-sm text-gray-500 leading-6">
                    Pages visited and general information about how you
                    interact with our website.
                  </p>
                </div>

              </div>
            </section>

            <section id="use" className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                02
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                How We Use Your Information
              </h2>

              <p className="text-gray-600 leading-8 mb-5">
                We may use collected information to provide, maintain, and
                improve Nexora.
              </p>

              <ul className="space-y-3 text-gray-600">
                <li>• Create and manage your account.</li>
                <li>• Process and deliver orders.</li>
                <li>• Provide customer support.</li>
                <li>• Send order confirmations and notifications.</li>
                <li>• Improve our website and services.</li>
                <li>• Detect fraud and unauthorized activity.</li>
                <li>• Maintain website security.</li>
              </ul>
            </section>

            <section className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                03
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Password Security
              </h2>

              <p className="text-gray-600 leading-8">
                Your password should remain confidential. Nexora should use
                appropriate password hashing and security practices to help
                protect account credentials.
              </p>

              <div className="mt-5 bg-gray-50 border border-gray-200 rounded-2xl p-5">
                <p className="text-sm text-gray-600 leading-7">
                  Never share your password with anyone. If you suspect
                  unauthorized access to your account, contact Nexora as soon
                  as possible.
                </p>
              </div>
            </section>

            <section className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                04
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Payment Information
              </h2>

              <p className="text-gray-600 leading-8">
                Payments may be processed by third-party payment providers.
                Where applicable, sensitive payment information is handled
                directly by those providers according to their own security
                and privacy policies.
              </p>
            </section>

            <section id="cookies" className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                05
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Cookies
              </h2>

              <p className="text-gray-600 leading-8 mb-5">
                Nexora may use cookies and similar technologies to improve
                website functionality.
              </p>

              <div className="grid sm:grid-cols-3 gap-4">

                <div className="bg-gray-50 rounded-2xl p-5">
                  <h3 className="font-semibold mb-2">
                    Authentication
                  </h3>
                  <p className="text-sm text-gray-500">
                    Help keep you signed in.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-5">
                  <h3 className="font-semibold mb-2">
                    Preferences
                  </h3>
                  <p className="text-sm text-gray-500">
                    Remember certain preferences.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-5">
                  <h3 className="font-semibold mb-2">
                    Analytics
                  </h3>
                  <p className="text-sm text-gray-500">
                    Understand website usage.
                  </p>
                </div>

              </div>
            </section>

            <section id="third-party" className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                06
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Third-Party Services
              </h2>

              <p className="text-gray-600 leading-8">
                Nexora may use third-party services for payment processing,
                email delivery, image hosting, analytics, cloud storage,
                and shipping. These providers may process information
                according to their own privacy policies.
              </p>
            </section>

            <section id="security" className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                07
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Data Security
              </h2>

              <p className="text-gray-600 leading-8">
                We take reasonable technical and organizational measures
                to protect personal information against unauthorized access,
                alteration, disclosure, or destruction.
              </p>
            </section>

            <section id="rights" className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                08
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Your Privacy Rights
              </h2>

              <p className="text-gray-600 leading-8 mb-5">
                Depending on applicable law, you may have rights concerning
                your personal information.
              </p>

              <ul className="space-y-3 text-gray-600">
                <li>• Request access to your information.</li>
                <li>• Request correction of inaccurate information.</li>
                <li>• Request deletion of certain information.</li>
                <li>• Ask how your information is being used.</li>
                <li>• Withdraw consent where applicable.</li>
              </ul>
            </section>

            <section className="mb-12">
              <span className="text-sm font-semibold text-gray-400">
                09
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Children's Privacy
              </h2>

              <p className="text-gray-600 leading-8">
                Nexora does not intentionally collect personal information
                from children without appropriate authorization. If you
                believe that a child has provided personal information,
                please contact us.
              </p>
            </section>

            <section id="changes">
              <span className="text-sm font-semibold text-gray-400">
                10
              </span>

              <h2 className="text-2xl font-bold mt-2 mb-4">
                Changes to This Policy
              </h2>

              <p className="text-gray-600 leading-8">
                We may update this Privacy Policy from time to time.
                Changes will be published on this page with an updated
                "Last Updated" date.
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
              to="/terms"
              className="text-gray-500 hover:text-black"
            >
              Terms & Conditions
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

export default Privacy;