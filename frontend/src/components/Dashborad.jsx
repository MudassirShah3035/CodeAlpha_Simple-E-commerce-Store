import React, { useContext } from "react";
import { AuthDataContext } from "../context/AuthContext";
import Product from "./Product";
import { ProductDataContext } from "../context/ProductContext";
import { FaBoxOpen } from "react-icons/fa";
import { MdInventory2, MdAttachMoney } from "react-icons/md";
import Adminsidebar from "./Adminsidebar";

const Dashborad = () => {
  const { userData } = useContext(AuthDataContext);
  const { myProducts } = useContext(ProductDataContext);

  const totalProducts = myProducts?.length || 0;

  const totalStock =
    myProducts?.reduce((total, product) => total + Number(product.stock || 0),0) || 0;

  const totalInventoryValue =
    myProducts?.reduce(
      (total, product) =>total + Number(product.price || 0) * Number(product.stock || 0),0) || 0;

  const userInitial =userData?.name?.trim()?.[0]?.toUpperCase() || "A";

  return (
    <div className="w-full min-h-screen bg-gray-100 px-3 sm:px-5 md:px-6 lg:px-8 py-6">

      <Adminsidebar />

      <div className="max-w-7xl mx-auto">

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-6 mb-6">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

            <div>
              <p className="text-sm font-semibold text-sky-600 mb-1">Admin Panel</p>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#112236]">Dashboard Overview</h1>
              <p className="text-sm text-gray-500 mt-2">Welcome back! Manage your products and inventory from here.</p>
            </div>

            <div className="flex items-center gap-3 bg-[#112236] rounded-xl px-4 py-3">
              <div className="w-11 h-11 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-lg">
                {userInitial}
              </div>

              <div>
                <p className="text-sm font-semibold text-white">{userData?.name || "Admin"}</p>
                <p className="text-xs text-gray-400 capitalize">{userData?.role || "Administrator"}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition-all duration-300">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Products</p>
                <p className="text-3xl font-bold text-[#112236] mt-2">{totalProducts}</p>

                <p className="text-xs text-gray-400 mt-2">Products uploaded by you</p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center">
                <FaBoxOpen className="text-xl text-sky-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Stock</p>
                <p className="text-3xl font-bold text-[#112236] mt-2">{totalStock}</p>
                <p className="text-xs text-gray-400 mt-2">Total available units</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center">
                <MdInventory2 className="text-2xl text-orange-500" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Inventory Value</p>
                <p className="text-3xl font-bold text-[#112236] mt-2">${totalInventoryValue.toLocaleString()}</p>
                <p className="text-xs text-gray-400 mt-2">Price × available stock</p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                <MdAttachMoney className="text-2xl text-green-600" />
              </div>

            </div>
          </div>
        </div>

        <div className="mt-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
            <div>
              <p className="text-sm font-semibold text-sky-600">Inventory</p>

              <h2 className="text-2xl font-bold text-[#112236] mt-1">My Products</h2>

              <p className="text-sm text-gray-500 mt-1">Products uploaded by {userData?.name || "you"}.</p>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-sm">
              <FaBoxOpen className="text-sky-600" />
              <span className="text-sm font-semibold text-gray-700">{totalProducts} Products</span>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <Product isDashboard={true} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashborad;