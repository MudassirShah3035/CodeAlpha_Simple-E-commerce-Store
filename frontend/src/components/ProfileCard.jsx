import React from "react";
import { useNavigate } from "react-router-dom";

const ProfileCard = ({ userData, handleLogout, onClose }) => {
  const navigate = useNavigate()
  return (
    <div className="absolute right-7 top-7 z-50 w-72">
      <div className="overflow-hidden rounded-2xl bg-white shadow-2xl border border-gray-200">
        <div className="bg-[#112236] px-5 py-6 text-center">

          <div
            className=" mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-bold text-4xl shadow-lg border-4 border-white/20
            ">
            {userData?.name?.trim()?.[0]?.toUpperCase() || "U"}
          </div>
          <h1 className="mt-3 text-2xl font-bold text-white">
            {userData?.name || "User"}
          </h1>
          <p className="mt-1 text-sm text-gray-400 truncate">
            {userData?.email}
          </p>
        </div>

        <div className="p-4">

          {userData?.role === "customer" ? (
  <button
    type="button"
    onClick={() => navigate("/profile")}
    className="w-full flex items-center justify-center py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition cursor-pointer"
  >
    View Profile
  </button>
) : (
  <button
    type="button"
    onClick={() => navigate("/admin-dashbored")}
    className="w-full flex items-center justify-center py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition cursor-pointer"
  >
    View Dashboard
  </button>
)}
          <button
            type="button"
            onClick={handleLogout}
            className=" w-full mt-3 flex items-center justify-center py-2.5 rounded-xl bg-red-50 text-red-600 text-sm font-semibold hover:bg-red-100 transition cursor-pointer">
            Log Out
          </button>

        </div>

      </div>
    </div>
  );
};

export default ProfileCard;