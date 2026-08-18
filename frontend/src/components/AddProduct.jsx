import React, { useContext, useState } from "react";
import axios from "axios";
import { AuthDataContext } from "../context/AuthContext";
import { GiCheckMark } from "react-icons/gi";


const AddProduct = () => {
  const { serverUrl } = useContext(AuthDataContext);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const [err, setErr] = useState("");
  const [success, setSuccess] = useState(false)

  const [frontendImage, setFrontendImage] = useState(null);
  const [backendImage, setBackendImage] = useState(null);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setErr("");
    setSuccess(true);

    try {
      if (!backendImage) {
        setErr("Please select a product image");
        return;
      }

      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("stock", stock);

      formData.append("image", backendImage);
      const result = await axios.post(
        `${serverUrl}/api/products/create-product`,
        formData,
        {withCredentials: true,}
      );
      console.log(result.data);
    } catch (error) {
  console.log("CREATE PRODUCT ERROR:", error);

  return res.status(500).json({
    success: false,
    message: error.message,
    error: error
  });
}
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setBackendImage(file);

    setFrontendImage(URL.createObjectURL(file));
  };

  return (
    <div>
      {success 
        ? <div className="flex items-center justify-center min-h-[200px]">
  <div className="flex flex-col items-center justify-center gap-3">
    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center shadow-sm">
      <GiCheckMark className="text-3xl text-green-600" />
    </div>
    <p className="text-lg font-semibold text-gray-800">Product Added Successfully</p>
    <p className="text-sm text-gray-500 text-center">Your product has been added to the store.</p>
  </div>
  </div> 
      :     <div className="min-h-screen bg-gray-100 p-4 sm:p-6 md:p-8">

  

      <div className="mb-6">
        <p className="text-sm font-medium text-sky-600 mb-1">Admin Panel</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#112236]">Add Product</h1>
        <p className="mt-1 text-sm text-gray-500">Add a new product to your store.</p>
      </div>
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-sm border border-gray-200 p-5 sm:p-7 md:p-8">
        {err && (
          <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
            {err}
          </div>
        )}

        <form
          className="space-y-5"
          onSubmit={handleAddProduct}
        >

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
            <input
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
              placeholder="Name of the product"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100"/>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>

            <textarea
              placeholder="Add description"
              onChange={(e) => setDescription(e.target.value)}
              value={description}
              rows="4"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 outline-none resize-none transition-all duration-200 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100"/>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Price</label>
              <input
                type="number"
                onChange={(e) => setPrice(e.target.value)}
                value={price}
                placeholder="Price of the product"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100"/>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Stock</label>

              <input
                type="number"
                onChange={(e) => setStock(e.target.value)}
                value={stock}
                placeholder="Available stock"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100"/>
            </div>

          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Select the Image</label>

            <div className="w-full border-2 border-dashed border-gray-300 rounded-xl p-5 bg-gray-50 hover:border-sky-400 transition-colors duration-200">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#112236] file:text-white hover:file:bg-sky-600 file:cursor-pointer"
              />

            </div>

            {frontendImage && (
              <div className="mt-4">
                <p className="text-sm text-gray-500 mb-2">
                  Image Preview
                </p>

                <img
                  src={frontendImage}
                  alt="Product Preview"
                  className="w-32 h-32 object-cover rounded-xl border border-gray-200"
                />
              </div>
            )}
          </div>

          <div className="pt-3">
            <button
              type="submit"
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#112236] text-white font-semibold shadow-sm hover:bg-sky-600 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Add Product
            </button>
          </div>

        </form>
      </div>
    </div>
      }
    </div>


  );
};

export default AddProduct;