import React, { useContext, useState } from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthDataContext } from "../context/AuthContext";
import logo from "../assets/logo.png";

const Signup = () => {
  const navigate = useNavigate();

  const { serverUrl, setUserData } = useContext(AuthDataContext);

  const [showPass, setShowPass] = useState(false);

  const [err, setErr] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [role, setRole] = useState("customer");

  const handleSignup = async (e) => {
    e.preventDefault();
    setErr("");

    if (!name || !email || !phoneNumber || !password) {
      setErr("Please fill in all required fields.");
      return;
    }

    if (password.length < 8) {
      setErr("Password must be at least 8 characters.");
      return;
    }

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        {
          name,
          email,
          phoneNumber,
          password,
          role,
        },
        {
          withCredentials: true,
        }
      );

      console.log("Signup successful:", result.data);

      setUserData(result.data);

      navigate("/login");
    } catch (error) {
      console.log("Signup error:", error);

      const message =
        error.response?.data?.message ||
        error.response?.data ||
        error.message ||
        "Something went wrong. Please try again.";

      setErr(message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8 sm:py-10">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">

        {/* ================= LEFT SIDE ================= */}
        <div className="hidden md:flex bg-[#112236] text-white p-10 lg:p-12 flex-col justify-between">

          <div>

            {/* Logo */}
            <div className="flex items-center gap-3">

              <img
                src={logo}
                alt="Nexora Logo"
                className="h-14 w-14 object-contain"
              />

              <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">
                NEXORA
              </h1>

            </div>

            {/* Description */}
            <p className="mt-6 ml-1 text-gray-300 text-base lg:text-lg leading-relaxed max-w-md">
              Discover products you love, enjoy exclusive deals,
              and experience shopping made simple.
            </p>

            {/* Features */}
            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                  ✓
                </div>

                <p className="text-gray-300">
                  Discover quality products
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                  ✓
                </div>

                <p className="text-gray-300">
                  Exclusive deals and offers
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                  ✓
                </div>

                <p className="text-gray-300">
                  Simple and secure shopping
                </p>
              </div>

            </div>

          </div>

          <div>
            <p className="text-gray-500 text-xs mb-2">© 2026 Nexora</p>
            <p className="text-gray-400 text-sm">Your shopping journey starts here.</p>
          </div>
        </div>

        <div className="p-6 sm:p-8 md:p-10 lg:p-12">
          {err && (
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-4 shadow-sm">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-100">
                <span className="text-base font-bold text-red-600">!</span>
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-red-700">Signup Failed</p>
                <p className="mt-1 text-sm leading-5 text-red-600 break-words">{err}</p>
              </div>

              <button
                type="button"
                onClick={() => setErr("")}
                className="ml-auto text-red-400 hover:text-red-600 text-lg cursor-pointer"
              >
                ×
              </button>

            </div>
          )}

          <div className="mb-7">

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Welcome to <span className="text-[#112236]">Nexora</span>
            </h1>
            <p className="mt-2 text-sm sm:text-base text-gray-500">Create your account and start shopping.</p>
          </div>

          <form className="space-y-5" onSubmit={handleSignup}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input type="text" placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 outline-none transition focus:border-[#112236] focus:ring-2 focus:ring-gray-200"/>
            </div>

            <div>

              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 outline-none transition focus:border-[#112236] focus:ring-2 focus:ring-gray-200"
              />

            </div>

            {/* Phone */}
            <div>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                placeholder="Enter your phone number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 outline-none transition focus:border-[#112236] focus:ring-2 focus:ring-gray-200"
              />

            </div>

            {/* Password */}
            <div>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 bg-white text-gray-800 outline-none transition focus:border-[#112236] focus:ring-2 focus:ring-gray-200"
                />

                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black cursor-pointer"
                >
                  {showPass ? (
                    <IoMdEyeOff size={21} />
                  ) : (
                    <IoMdEye size={21} />
                  )}
                </button>

              </div>

              <p className="mt-1.5 text-xs text-gray-400">
                Password must be at least 8 characters.
              </p>

            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Role</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <label
                  onClick={() => setRole("customer")}
                  className={`cursor-pointer flex items-center gap-3 px-4 py-3 rounded-xl bg-white transition-all duration-200 ${
                    role === "customer"
                      ? "border-2 border-[#112236] bg-gray-50"
                      : "border border-gray-200 hover:border-gray-400"
                  }`}>

                  <input
                    type="radio"
                    name="role"
                    value="customer"
                    checked={role === "customer"}
                    onChange={() => setRole("customer")}
                    className="hidden"
                  />

                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      role === "customer"
                        ? "border-2 border-[#112236]"
                        : "border border-gray-300"
                    }`}
                  >

                    {role === "customer" && (
                      <div className="w-2.5 h-2.5 rounded-full bg-[#112236]" />
                    )}

                  </div>

                  <div>

                    <p className="text-sm font-semibold text-gray-800">
                      Customer
                    </p>

                    <p className="text-xs text-gray-500">
                      Shop products
                    </p>

                  </div>

                </label>

                {/* Admin */}
                <label
                  onClick={() => setRole("admin")}
                  className={`cursor-pointer flex items-center gap-3 px-4 py-3 rounded-xl bg-white transition-all duration-200 ${
                    role === "admin"
                      ? "border-2 border-[#112236] bg-gray-50"
                      : "border border-gray-200 hover:border-gray-400"
                  }`}
                >

                  <input
                    type="radio"
                    name="role"
                    value="admin"
                    checked={role === "admin"}
                    onChange={() => setRole("admin")}
                    className="hidden"
                  />

                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      role === "admin"
                        ? "border-2 border-[#112236]"
                        : "border border-gray-300"
                    }`}
                  >

                    {role === "admin" && (
                      <div className="w-2.5 h-2.5 rounded-full bg-[#112236]" />
                    )}

                  </div>

                  <div>

                    <p className="text-sm font-semibold text-gray-800">
                      Admin
                    </p>

                    <p className="text-xs text-gray-500">
                      Manage store
                    </p>

                  </div>

                </label>

              </div>

            </div>

            <div className="flex items-start gap-3">

              <input
                id="terms"
                name="terms"
                type="checkbox"
                className="w-5 h-5 mt-1 accent-[#112236] cursor-pointer shrink-0"
              />

              <label
                htmlFor="terms"
                className="text-sm text-gray-500 cursor-pointer leading-6"
              >
                I agree to{" "}

                <Link
                  to="/terms"
                  className="text-[#112236] font-semibold hover:underline"
                >
                  Terms & Conditions
                </Link>

                {" "}and{" "}

                <Link
                  to="/privacy-policy"
                  className="text-[#112236] font-semibold hover:underline"
                >
                  Privacy Policy
                </Link>

              </label>

            </div>
            <button
              type="submit"
              className="w-full bg-[#112236] text-white py-3.5 rounded-xl font-semibold hover:bg-blue-950 active:scale-[0.99] transition duration-200 cursor-pointer shadow-sm"
            >
              Create Account
            </button>

          </form>
          <p className="text-center text-sm text-gray-500 mt-7">

            Already have an account?{" "}

            <span
              className="text-[#112236] font-semibold cursor-pointer hover:underline"
              onClick={() => navigate("/login")}
            >
              Log In
            </span>

          </p>

        </div>

      </div>

    </div>
  );
};

export default Signup;