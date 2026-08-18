import React, { useContext, useState } from "react";
import Adminsidebar from "../components/Adminsidebar";
import Dashborad from "../components/Dashborad";
import AllProducts from "../components/AllProducts";
import AddProduct from "../components/AddProduct";
import { MdMenu, MdClose } from "react-icons/md";
import { ProductDataContext } from "../context/ProductContext";

const Admin = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { activePage } = useContext(ProductDataContext);

  return (
    <div className="min-h-screen bg-gray-100">

      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-[200] lg:hidden w-11 h-11 flex items-center justify-center rounded-xl bg-[#112236] text-white shadow-lg hover:bg-[#1a344f] active:scale-95 transition-all duration-200"
      >
        {sidebarOpen ? (
          <MdClose className="w-6 h-6" />
        ) : (
          <MdMenu className="w-6 h-6" />
        )}
      </button>

      <div
        className={`fixed top-0 left-0 z-[150] h-screen w-64 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        <Adminsidebar />
      </div>

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <main className="w-full min-h-screen transition-all duration-300 lg:ml-64 lg:w-[calc(100%-16rem)]">

        {activePage === "dashboard" && (
          <Dashborad />
        )}

        {activePage === "products" && (
          <AllProducts />
        )}

        {activePage === "add-product" && (
          <AddProduct />
        )}

      </main>

    </div>
  );
};

export default Admin;