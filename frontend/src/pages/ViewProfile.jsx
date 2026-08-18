import React, { useContext } from "react";
import { AuthDataContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ViewProfile = () => {
  const { userData } = useContext(AuthDataContext);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <main className="px-4 py-10 md:px-8">
        <div className="max-w-5xl mx-auto mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-[#112236]">
            My Profile
          </h1>
          <p className="mt-1 text-gray-500">
            View and manage your account information
          </p>
        </div>

        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
          <div className="bg-[#112236] px-6 py-8 md:px-10">
            <div className="flex flex-col md:flex-row items-center gap-5">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-4xl font-bold shadow-lg border-4 border-white/20">
                {userData?.name?.trim()?.[0]?.toUpperCase() || "U"}
              </div>

              <div className="text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  {userData?.name || "User"}
                </h2>

                <p className="mt-1 text-gray-300">
                  {userData?.email || "No email available"}
                </p>

                <span className="inline-block mt-3 px-4 py-1 rounded-full bg-orange-500/20 text-orange-400 text-sm font-semibold capitalize">
                  {userData?.role || "Customer"}
                </span>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-10">
            <h3 className="text-xl font-bold text-[#112236] mb-6">
              Personal Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-xl bg-gray-50 border border-gray-200">
                <p className="text-sm text-gray-500 mb-1">Full Name</p>
                <p className="text-base font-semibold text-gray-800">
                  {userData?.name || "Not available"}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-gray-50 border border-gray-200">
                <p className="text-sm text-gray-500 mb-1">Email Address</p>
                <p className="text-base font-semibold text-gray-800 break-all">
                  {userData?.email || "Not available"}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-gray-50 border border-gray-200">
                <p className="text-sm text-gray-500 mb-1">Account Type</p>
                <p className="text-base font-semibold text-gray-800 capitalize">
                  {userData?.role || "Customer"}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-gray-50 border border-gray-200">
                <p className="text-sm text-gray-500 mb-1">Account Status</p>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                  <p className="text-base font-semibold text-gray-800">
                    Active
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-bold text-[#112236] mb-5">
                Account Information
              </h3>

              <div className="rounded-xl border border-gray-200 divide-y divide-gray-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-5">
                  <div>
                    <p className="font-semibold text-gray-800">Account ID</p>
                    <p className="text-sm text-gray-500">
                      Your unique account identifier
                    </p>
                  </div>

                  <p className="text-sm font-medium text-gray-600 break-all">
                    {userData?._id || "Not available"}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-5">
                  <div>
                    <p className="font-semibold text-gray-800">
                      Email Verification
                    </p>
                    <p className="text-sm text-gray-500">
                      Verification status of your email
                    </p>
                  </div>

                  <span className="w-fit px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                    Verified
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ViewProfile;