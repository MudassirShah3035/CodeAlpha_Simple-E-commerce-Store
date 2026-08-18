import React, { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductDataContext } from "../context/ProductContext";
import { MdEdit, MdDelete, MdInventory2, MdArrowBack,} from "react-icons/md";
import { MdKeyboardBackspace } from "react-icons/md";
import axios from "axios";


const ManageProduct = () => {
  const navigate = useNavigate();
  const { productId } = useParams();
  const { myProducts } = useContext(ProductDataContext);
  const {serverUrl} = useContext(ProductDataContext)


  const handleDelete = async (e) =>{
    e.preventDefault();
    try {
      const result = await axios.delete(`${serverUrl}/api/products/delete-product/${productId}`,{withCredentials: true});
      navigate(-1);
    } catch (error) {
        console.log("DELETE PRODUCT ERROR:", error);
    }
  }

  const product = myProducts?.find(
    (item) => String(item._id) === String(productId)
  );

  // Product not found
  if (!product) {
    return (
      <div className="w-full min-h-screen bg-gray-100">

        {/* Top Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="h-16 flex items-center">

              <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg
                text-gray-600 hover:text-[#112236]
                hover:bg-gray-100 transition-all duration-200 cursor-pointer"
              >
                <MdArrowBack className="text-xl" />
                <span className="text-sm font-medium">
                  Back
                </span>
              </button>

            </div>

          </div>
        </div>

        {/* Not Found */}
        <main className="flex items-center justify-center px-4 py-10">

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm
          p-8 text-center max-w-md w-full">

            <div className="w-16 h-16 rounded-full bg-gray-100
            flex items-center justify-center mx-auto">

              <MdInventory2 className="text-4xl text-gray-400" />

            </div>

            <h2 className="text-xl font-bold text-[#112236] mt-4">
              Product Not Found
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              The product you are looking for does not exist
              or is no longer available.
            </p>

            <button
              onClick={() => navigate("/admin-dashbored")}
              className="mt-5 px-5 py-3 rounded-xl
              bg-[#112236] text-white font-semibold
              hover:bg-sky-600 transition-all duration-300 cursor-pointer"
            >
              Go to Dashboard
            </button>

          </div>

        </main>

      </div>
    );
  }

  const productImage = Array.isArray(product.image)
    ? product.image[0]
    : product.image;

  return (
    <div className="w-full min-h-screen bg-gray-100">

      {/* Top Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="min-h-16 py-3 flex items-center justify-between gap-4">

            {/* Back Button */}
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2
              px-3 py-2 rounded-lg
              text-gray-600
              hover:text-[#112236]
              hover:bg-gray-100
              transition-all duration-200
              cursor-pointer"
            >
              <MdKeyboardBackspace />


              <span className="text-sm font-medium">
                Back
              </span>
            </button>

            {/* Page Title */}
            <div className="text-right">

              <p className="text-xs sm:text-sm font-semibold text-sky-600">
                Admin Panel
              </p>

              <h1 className="text-lg sm:text-xl font-bold text-[#112236]">
                Manage Product
              </h1>

            </div>

          </div>

        </div>

      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7">

        {/* Product Card */}
        <div className="bg-white rounded-2xl border border-gray-200
        shadow-sm overflow-hidden">

          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* Product Image */}
            <div className="bg-gray-100
            min-h-[280px]
            sm:min-h-[400px]
            lg:min-h-[520px]
            flex items-center justify-center">

              {productImage ? (
                <img
                  src={productImage}
                  alt={product.name}
                  className="w-full h-full
                  min-h-[280px]
                  sm:min-h-[400px]
                  lg:min-h-[520px]
                  object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center">

                  <MdInventory2 className="text-6xl text-gray-400" />

                  <p className="text-sm text-gray-500 mt-2">
                    No image available
                  </p>

                </div>
              )}

            </div>

            {/* Product Details */}
            <div className="p-5 sm:p-7 lg:p-9 flex flex-col">

              {/* Product Name + Status */}
              <div className="flex items-start justify-between gap-4">

                <div className="min-w-0">

                  <p className="text-xs font-semibold uppercase
                  tracking-wider text-sky-600">
                    Product
                  </p>

                  <h2 className="text-2xl sm:text-3xl font-bold
                  text-[#112236] mt-1 break-words">
                    {product.name}
                  </h2>

                </div>

                {/* Stock Status */}
                <span
                  className={`px-3 py-1.5 rounded-lg
                  text-xs font-semibold whitespace-nowrap
                  ${
                    Number(product.stock) > 0
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {Number(product.stock) > 0
                    ? "In Stock"
                    : "Out of Stock"}
                </span>

              </div>

              {/* Price */}
              <div className="mt-7">

                <p className="text-sm text-gray-500">
                  Price
                </p>

                <p className="text-3xl sm:text-4xl font-bold
                text-sky-600 mt-1">
                  ${Number(product.price || 0).toLocaleString()}
                </p>

              </div>

              {/* Description */}
              <div className="mt-7">

                <p className="text-sm font-semibold text-[#112236]">
                  Description
                </p>

                <p className="text-sm text-gray-500 mt-2 leading-6">
                  {product.description || "No description available."}
                </p>

              </div>

              {/* Stock Information */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">

                {/* Stock */}
                <div className="p-4 rounded-xl bg-gray-50
                border border-gray-200">

                  <p className="text-xs text-gray-500">
                    Available Stock
                  </p>

                  <p className="text-xl font-bold text-[#112236] mt-1">
                    {product.stock || 0}
                  </p>

                  <p className="text-xs text-gray-400 mt-1">
                    Units
                  </p>

                </div>

                {/* Inventory Value */}
                <div className="p-4 rounded-xl bg-gray-50
                border border-gray-200">

                  <p className="text-xs text-gray-500">
                    Inventory Value
                  </p>

                  <p className="text-xl font-bold text-[#112236] mt-1">
                    $
                    {(
                      Number(product.price || 0) *
                      Number(product.stock || 0)
                    ).toLocaleString()}
                  </p>

                  <p className="text-xs text-gray-400 mt-1">
                    Current value
                  </p>

                </div>

              </div>

              {/* Product ID */}
              <div className="mt-5 p-4 rounded-xl bg-gray-50
              border border-gray-200">

                <p className="text-xs text-gray-500">
                  Product ID
                </p>

                <p className="text-xs text-gray-700 font-medium
                mt-1 break-all">
                  {product._id}
                </p>

              </div>

              {/* ACTION BUTTONS */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">

                {/* Edit */}
                <button
                  onClick={() =>
                    navigate(`/manage-product/editProduct/${productId}`)
                  }
                  className="flex items-center justify-center
                  gap-2 w-full
                  px-5 py-3
                  rounded-xl
                  bg-[#112236]
                  text-white
                  font-semibold
                  hover:bg-sky-600
                  active:scale-95
                  transition-all duration-300
                  cursor-pointer"
                >

                  <MdEdit className="text-xl" />

                  <span>
                    Edit Product
                  </span>

                </button>

                {/* Delete */}
                <button
                  onClick={handleDelete}
                  className="flex items-center justify-center
                  gap-2 w-full
                  px-5 py-3
                  rounded-xl
                  bg-red-50
                  text-red-600
                  border border-red-200
                  font-semibold
                  hover:bg-red-600
                  hover:text-white
                  active:scale-95
                  transition-all duration-300
                  cursor-pointer"
                >

                  <MdDelete className="text-xl" />

                  <span>
                    Delete Product
                  </span>

                </button>

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
};

export default ManageProduct;