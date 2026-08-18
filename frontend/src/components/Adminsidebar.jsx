import React, { useContext } from "react";
import logo from "../assets/logo.png";
import { IoIosLogOut } from "react-icons/io";
import { MdDashboard } from "react-icons/md";
import { FaBoxOpen, FaPlus } from "react-icons/fa";
import { AuthDataContext } from "../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ProductDataContext } from "../context/ProductContext";

const Adminsidebar = () => {
  const { serverUrl, userData, setUserData } =
    useContext(AuthDataContext);

  const { activePage, setActivePage } =
    useContext(ProductDataContext);

  const navigate = useNavigate();

  const handleLogout = async (e) => {
    e.preventDefault();

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/logout`,{},{ withCredentials: true }
      );

      setUserData(null);
      navigate("/login");
    } catch (error) {
      console.log("Logout error:", error);
      console.log(
        error.response?.data?.message || error.message
      );
    }
  };

  return (
    <aside className="fixed left-0 top-0 z-50 w-64 h-screen bg-[#112236] text-white shadow-2xl flex flex-col">

      <div className="flex items-center gap-2 px-5 py-6 border-b border-white/10 cursor-pointer" onClick={()=>navigate('/')}>

        <img
          src={logo}
          alt="Nexora Logo"
          className="w-16 h-16 object-contain flex-shrink-0"
        />

        <div className="flex flex-col justify-center">

          <h1 className="text-3xl font-extrabold tracking-widest text-white leading-none">
            NEXORA
          </h1>

          <p className="mt-2 text-[10px] font-medium tracking-[0.25em] text-gray-400">
            ADMIN PANEL
          </p>

        </div>
      </div>

      <nav className="flex-1 px-4 py-7">

        <p className="px-3 mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
          Management
        </p>

        <ul className="space-y-2">

          <li>
            <button
              onClick={() => setActivePage("dashboard")}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-all duration-200 cursor-pointer
                ${
                  activePage === "dashboard"
                    ? "bg-sky-500 text-white shadow-lg shadow-sky-500/20"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }
              `}
            >
              <MdDashboard className="text-xl" />
              <span>
                Dashboard
              </span>
            </button>
          </li>

          <li>
            <button
              onClick={() => setActivePage("products")}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-all duration-200 cursor-pointer
                ${
                  activePage === "products"
                    ? "bg-sky-500 text-white shadow-lg shadow-sky-500/20"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }
              `}
            >
              <FaBoxOpen className="text-lg" />

              <span>
                All Products
              </span>
            </button>
          </li>

          <li>
            <button
              onClick={() => setActivePage("add-product")}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-all duration-200 cursor-pointer
                ${
                  activePage === "add-product"? "bg-sky-500 text-white shadow-lg shadow-sky-500/20": "text-gray-300 hover:bg-white/10 hover:text-white"}`}>
              <FaPlus className="text-lg" />
              <span>Add Product</span>
            </button>
          </li>
        </ul>
      </nav>

      <div className="px-4 mb-4">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-white/5 border border-white/10">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-500 text-white font-bold uppercase flex-shrink-0">
            {userData?.name?.trim()?.[0]?.toUpperCase() || "A"}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">{userData?.name || "Admin"}</p>
            <p className="text-xs text-gray-400 truncate">{userData?.role || "Administrator"}</p>
          </div>
        </div>
      </div>
      <div className="px-4 py-5 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-gray-300 border border-white/10 hover:bg-red-500/10 hover:border-red-400/30 hover:text-red-400 transition-all duration-200 cursor-pointer">
          <IoIosLogOut className="text-xl" />
          <span className="font-medium">Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Adminsidebar;