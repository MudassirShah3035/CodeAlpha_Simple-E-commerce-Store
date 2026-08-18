import React, { useContext } from "react";
import { AuthDataContext } from "../context/AuthContext";
import Product from "./Product";
import { ProductDataContext } from "../context/ProductContext";
import { MdInventory2, MdAttachMoney, MdWarehouse,} from "react-icons/md";
import { FaBoxOpen } from "react-icons/fa";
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
  const firstLetter =
    userData?.name?.trim()?.[0]?.toUpperCase() || "A";
  return (
    <div className="w-full min-h-screen bg-gray-100">
      <Adminsidebar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
<div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-6 mb-7">
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
    <div className="min-w-0">
      <p className="text-sm font-semibold text-sky-600 mb-1">Admin Panel</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-[#112236]">All Products</h1>
      <p className="text-sm text-gray-500 mt-2">View and manage all products available in your store.</p>
    </div>

    <div className="flex items-center gap-3 bg-[#112236] rounded-xl px-4 py-3 w-full sm:w-auto">
      <div className="w-11 h-11 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-lg uppercase flex-shrink-0">
        {firstLetter}
      </div>

      <div className="min-w-0">
        <p className="text-sm font-semibold text-white truncate">{userData?.name || "Admin"}</p>
        <p className="text-xs text-gray-400 capitalize">{userData?.role || "Administrator"}</p>
      </div>
    </div>
  </div>
</div>

        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[#112236]">Store Overview</h2>
          <p className="text-sm text-gray-500 mt-1">Here's an overview of your store inventory.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="group bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Products</p>
                <p className="mt-2 text-3xl font-bold text-[#112236]">{totalProducts}</p>
                <p className="mt-2 text-xs text-gray-400">Products you have added</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center">
                <FaBoxOpen className="text-xl text-sky-600" />
              </div>
            </div>
          </div>

          <div className="group bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Stock</p>
                <p className="mt-2 text-3xl font-bold text-[#112236]">{totalStock}</p>
                <p className="mt-2 text-xs text-gray-400">Available units in inventory</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center">
                <MdInventory2 className="text-2xl text-orange-500" />
              </div>
            </div>
          </div>

          <div className="group bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Inventory Value</p>
                <p className="mt-2 text-3xl font-bold text-[#112236]">${totalInventoryValue.toLocaleString()}</p>
                <p className="mt-2 text-xs text-gray-400">Current stock value</p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                <MdAttachMoney className="text-2xl text-green-600" />
              </div>
            </div>
          </div>

        </div>

        <div className="mt-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#112236]">My Products</h2>
              <p className="text-sm text-gray-500 mt-1">Products uploaded by your account.</p>
            </div>

            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-gray-200 shadow-sm w-fit">
              <MdWarehouse className="text-sky-600 text-lg" />
              <span className="text-sm font-semibold text-gray-700">{totalProducts} Products</span>
            </div>

          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <Product isDashboard={true} />
          </div>

        </div>

      </main>

    </div>
  );
};
export default Dashborad;