import React, { useContext, useState } from "react";
import logo from "../assets/logo.png";
import { IoMdSearch } from "react-icons/io";
import { CgMenu, CgClose } from "react-icons/cg";
import { IoCartOutline } from "react-icons/io5";
import { AuthDataContext } from "../context/AuthContext";
import { CartDataContext } from "../context/CartContext";
import { useNavigate, Link, NavLink } from "react-router-dom";
import axios from "axios";
import ProfileCard from "./ProfileCard";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [profCard, setProfCard] = useState(false);

  const { serverUrl, userData, setUserData } = useContext(AuthDataContext);
  const { cartData } = useContext(CartDataContext);
  const navigate = useNavigate();

  const cartCount =
    cartData?.items?.reduce(
      (total, item) => total + Number(item.quantity || 0),
      0
    ) || 0;

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const handleLogout = async (e) => {
    e.preventDefault();

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/logout`,
        {},
        {
          withCredentials: true,
        }
      );

      console.log(result.data);

      setUserData(null);
      setProfCard(false);
      setIsOpen(false);

      navigate("/login");
    } catch (error) {
      console.log("Logout error:", error);
      console.log(error.response?.data?.message || error.message);
    }
  };

  const desktopNavStyle = ({ isActive }) =>
    `block px-3 py-2 rounded-lg transition-all duration-200 ${
      isActive
        ? "bg-sky-500/15 text-sky-400 font-semibold"
        : "text-gray-300 hover:bg-white/5 hover:text-white"
    }`;

  const mobileNavStyle = ({ isActive }) =>
    `block px-4 py-3 rounded-lg transition-all duration-200 ${
      isActive
        ? "bg-sky-500/15 text-sky-400 font-semibold"
        : "text-gray-300 hover:bg-slate-800 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#112236] text-white shadow-md font-sans">
      <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-5 md:px-6 lg:px-8 xl:px-10">
        <nav className="min-h-[64px] sm:min-h-[68px] md:min-h-[72px] lg:min-h-[76px] flex items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6">

          <div className="flex-shrink-0">
            <Link to="/" onClick={closeMenu} className="flex items-center group">
              <img
                src={logo}
                alt="Nexora Logo"
                className="h-9 sm:h-10 md:h-11 lg:h-12 xl:h-14 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <span className="text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl font-bold tracking-wider ml-1 sm:ml-1.5 md:ml-2">
                NEXORA
              </span>
            </Link>
          </div>

          <div className="hidden lg:flex flex-1 justify-center">
            <ul className="flex items-center gap-2 xl:gap-3 text-sm xl:text-base font-medium">
              <li>
                <NavLink to="/" className={desktopNavStyle}>
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink to="/shop" className={desktopNavStyle}>
                  Shop
                </NavLink>
              </li>

              <li>
                <NavLink to="/about" className={desktopNavStyle}>
                  About
                </NavLink>
              </li>

              <li>
                <NavLink to="/contact" className={desktopNavStyle}>
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>

          <div className="hidden sm:block flex-1 sm:max-w-[190px] md:max-w-[250px] lg:max-w-[220px] xl:max-w-[300px]">
            <div className="relative">
              <IoMdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-lg md:text-xl" />

              <input
                type="text"
                placeholder="Search products..."
                className="w-full h-9 sm:h-10 md:h-10 lg:h-11 bg-[#e8ecef] text-slate-800 placeholder-gray-500 pl-9 md:pl-10 pr-3 md:pr-4 rounded-lg text-xs sm:text-sm outline-none focus:ring-2 focus:ring-sky-400 transition"
              />
            </div>
          </div>

          {userData ? (
            <div className="hidden sm:flex items-center gap-1.5 md:gap-2 lg:gap-3 flex-shrink-0">

              <button
                type="button"
                onClick={() => navigate("/cart")}
                className="relative p-1.5 md:p-2 rounded-full hover:bg-slate-700 transition cursor-pointer"
              >
                <IoCartOutline className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7" />

                <span className="absolute -top-1 -right-1 w-4 h-4 md:w-5 md:h-5 flex items-center justify-center rounded-full bg-orange-500 text-[9px] md:text-xs font-bold border-2 border-[#112236]">
                  {cartCount}
                </span>
              </button>

              <p className="hidden lg:block text-xs xl:text-sm font-semibold max-w-[100px] xl:max-w-[120px] truncate">
                {userData.name}
              </p>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfCard(!profCard)}
                  className="w-9 h-9 md:w-10 md:h-10 lg:w-11 lg:h-11 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-bold text-base md:text-lg shadow-lg border-2 border-white/20 cursor-pointer hover:scale-105 transition-transform"
                >
                  {userData?.name?.trim()?.charAt(0)?.toUpperCase() || "U"}
                </button>

                <div
                  className={`absolute right-0 top-full mt-2 z-[100] transition-all duration-300 ease-out ${
                    profCard
                      ? "opacity-100 translate-y-0 scale-100 visible"
                      : "opacity-0 -translate-y-2 scale-95 invisible pointer-events-none"
                  }`}
                >
                  <ProfileCard
                    userData={userData}
                    handleLogout={handleLogout}
                    onClose={() => setProfCard(false)}
                  />
                </div>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="hidden sm:block px-3 md:px-4 lg:px-5 py-2 text-xs md:text-sm font-semibold bg-orange-400 text-white rounded-lg hover:bg-orange-500 transition cursor-pointer whitespace-nowrap"
            >
              Log In
            </button>
          )}

          <button
            onClick={toggleMenu}
            type="button"
            className="ml-auto flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 md:w-10 md:h-10 rounded-lg text-gray-300 hover:text-white hover:bg-slate-800 transition cursor-pointer lg:hidden flex-shrink-0"
          >
            {isOpen ? (
              <CgClose className="w-6 h-6 md:w-7 md:h-7 text-sky-400" />
            ) : (
              <CgMenu className="w-6 h-6 md:w-7 md:h-7" />
            )}
          </button>
        </nav>

        {isOpen && (
          <div className="lg:hidden border-t border-slate-800 bg-[#0d1a29] px-1 sm:px-2 md:px-3 py-4">

            <div className="relative mb-4">
              <IoMdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />

              <input
                type="text"
                placeholder="Search products..."
                className="w-full h-10 sm:h-11 bg-[#e8ecef] text-slate-800 placeholder-gray-500 pl-10 pr-4 rounded-lg text-sm outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <ul className="flex flex-col gap-1">
              <li>
                <NavLink to="/" onClick={closeMenu} className={mobileNavStyle}>
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink to="/shop" onClick={closeMenu} className={mobileNavStyle}>
                  Shop
                </NavLink>
              </li>

              <li>
                <NavLink to="/about" onClick={closeMenu} className={mobileNavStyle}>
                  About
                </NavLink>
              </li>

              <li>
                <NavLink to="/contact" onClick={closeMenu} className={mobileNavStyle}>
                  Contact
                </NavLink>
              </li>
            </ul>

            {userData ? (
              <div className="mt-4 pt-4 border-t border-slate-700">

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setProfCard(!profCard)}
                    className="w-10 h-10 sm:w-11 sm:h-11 flex-shrink-0 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-bold text-lg"
                  >
                    {userData?.name?.trim()?.charAt(0)?.toUpperCase() || "U"}
                  </button>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">
                      {userData.name}
                    </p>

                    <p className="text-xs text-gray-400 truncate">
                      {userData.email}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      navigate("/cart");
                    }}
                    className="relative p-2 rounded-full hover:bg-slate-700 transition"
                  >
                    <IoCartOutline className="w-6 h-6" />

                    <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center rounded-full bg-orange-500 text-xs font-bold">
                      {cartCount}
                    </span>
                  </button>
                </div>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-out ${
                    profCard
                      ? "max-h-[500px] opacity-100 mt-4"
                      : "max-h-0 opacity-0 mt-0"
                  }`}
                >
                  <ProfileCard
                    userData={userData}
                    handleLogout={handleLogout}
                    onClose={() => setProfCard(false)}
                  />
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full mt-4 py-2.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white transition font-semibold text-sm cursor-pointer"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  navigate("/login");
                }}
                className="w-full mt-4 py-3 bg-sky-600 hover:bg-sky-500 rounded-lg font-semibold transition cursor-pointer"
              >
                Log In
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;