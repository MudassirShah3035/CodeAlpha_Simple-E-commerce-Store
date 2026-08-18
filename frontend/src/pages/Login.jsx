import React, { useContext, useState } from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthDataContext } from "../context/AuthContext";
import logo from "../assets/logo.png";

const LogIn = () => {
  const navigate = useNavigate();

  const { serverUrl, setUserData } = useContext(AuthDataContext);

  const [showPass, setShowPass] = useState(false);
  const [err, setErr] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogIn = async (e) => {
    e.preventDefault();

    setErr("");

    if (!email || !password) {
      setErr("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const result = await axios.post(
        `${serverUrl}/api/auth/login`,
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      console.log(result.data);

      setUserData(result.data);

      navigate("/");
    } catch (error) {
      console.log(error);

      setErr(
        error.response?.data?.message ||
          (typeof error.response?.data === "string"
            ? error.response.data
            : "Unable to login. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8 sm:py-10">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">
        <div className="hidden md:flex bg-[#112236] text-white p-10 lg:p-12 flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <img
                src={logo}
                alt="Nexora Logo"
                className="h-12 lg:h-14 w-auto object-contain"/>
              <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">Nexora</h1>
            </div>
            <p className="mt-6 ml-2 text-gray-300 text-base lg:text-lg leading-relaxed max-w-md">
              Discover products you love, enjoy exclusive deals,
              and experience shopping made simple.
            </p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Your shopping journey starts here.</p>
          </div>
        </div>
        <div className="p-6 sm:p-8 md:p-10 lg:p-12">
          {err && (
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100">
                <span className="text-sm font-bold text-red-600">!</span>
              </div>
              <p className="text-sm font-medium text-red-600 leading-6">
                {err}
              </p>
            </div>
          )}

          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Welcome to <span className="text-black">Nexora</span>
            </h1>
            <p className="mt-2 text-gray-500">
              Log in to your account and start shopping.
            </p>
          </div>

          <form
            className="space-y-5"
            onSubmit={handleLogIn}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none transition focus:border-black focus:ring-2 focus:ring-gray-200"/>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 outline-none transition focus:border-black focus:ring-2 focus:ring-gray-200"/>
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black transition cursor-pointer">
                  {showPass ? (<IoMdEyeOff size={20} />) : (<IoMdEye size={20} />)}
                </button>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                className="w-5 h-5 mt-1 accent-black cursor-pointer"/>

              <label
                htmlFor="terms"
                className="text-sm text-gray-500 cursor-pointer leading-6">
                I agree to{" "}
                <Link
                  to="/terms"
                  className="text-black font-medium hover:underline">Terms & Conditions
                </Link>
                {" "}and{" "}
                <Link
                  to="/privacy-policy"
                  className="text-black font-medium hover:underline">Privacy Policy
                </Link>
              </label>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#112236] text-white py-3.5 rounded-xl font-semibold hover:bg-[#1a344e] transition duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? "Logging In..." : "Log In"}
            </button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-7">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-black font-semibold cursor-pointer hover:underline">
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};
export default LogIn;