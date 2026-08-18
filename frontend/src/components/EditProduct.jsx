import React, {
  useContext,
  useEffect,
  useState,
} from "react";
import axios from "axios";
import { AuthDataContext } from "../context/AuthContext";
import { ProductDataContext } from "../context/ProductContext";
import { GiCheckMark } from "react-icons/gi";
import { MdInventory2, MdArrowBack } from "react-icons/md";
import { useNavigate, useParams } from "react-router-dom";

const EditProduct = () => {
  const { myProducts } = useContext(ProductDataContext);
  const { serverUrl } = useContext(AuthDataContext);
  const navigate = useNavigate();

  const { productId } = useParams();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const [err, setErr] = useState("");
  const [success, setSuccess] = useState(false);

  const [frontendImage, setFrontendImage] = useState(null);
  const [backendImage, setBackendImage] = useState(null);

  const product = myProducts?.find(
    (item) => item._id === productId
  );

  useEffect(() => {
    if (product) {
      setName(product.name || "");
      setDescription(product.description || "");
      setPrice(product.price || "");
      setStock(product.stock || "");

      if (product.image) {
        setFrontendImage(
          Array.isArray(product.image)
            ? product.image[0]
            : product.image
        );
      }
    }
  }, [product]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();

    setErr("");
    setSuccess(false);

    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("stock", stock);

      if (backendImage) {
        formData.append("image", backendImage);
      }

      const result = await axios.put(
        `${serverUrl}/api/products/update-product/${productId}`,
        formData,
        {
          withCredentials: true,
        }
      );

      console.log("UPDATED PRODUCT:", result.data);

      setSuccess(true);

      setTimeout(() => {
        navigate(`/manage-product/${productId}`);
      }, 2000);

    } catch (error) {
      console.log("UPDATE PRODUCT ERROR:", error);

      setErr(
        error.response?.data?.message ||
          "Something went wrong while updating the product."
      );
    }
  };

  if (!product) {
    return (
      <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-2xl border border-gray-200 shadow-sm p-8 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-gray-100 flex items-center justify-center">
            <MdInventory2 className="text-4xl text-gray-400" />
          </div>

          <h2 className="text-xl font-bold text-[#112236] mt-4">
            Product Not Found
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            The product you are trying to edit does not
            exist or is no longer available.
          </p>

          <button
            onClick={() => navigate(-1)}
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#112236] text-white font-semibold hover:bg-sky-600 transition-colors cursor-pointer"
          >
            <MdArrowBack />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 sm:p-10 text-center w-full max-w-md">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
            <GiCheckMark className="text-3xl text-green-600" />
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mt-4">
            Product Updated Successfully
          </h2>

          <p className="text-sm text-gray-500 text-center mt-2">
            Your product has been updated successfully.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-4xl mx-auto">

        <div className="flex items-center gap-3 mb-5">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-xl bg-white border border-gray-200 shadow-sm flex items-center justify-center text-[#112236] hover:bg-[#112236] hover:text-white transition-all duration-200 cursor-pointer"
            title="Go Back"
          >
            <MdArrowBack className="text-xl" />
          </button>

          <div>
            <p className="text-sm font-semibold text-sky-600">
              Admin Panel
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#112236]">
              Edit Product
            </h1>
          </div>
        </div>

        <p className="text-sm text-gray-500 mb-6">
          Update the information of your product.
        </p>

        <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-200 p-5 sm:p-7 md:p-8">

          {err && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
              {err}
            </div>
          )}

          <form
            className="space-y-5"
            onSubmit={handleUpdateProduct}
          >

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Product Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter product name"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description
              </label>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter product description"
                rows="4"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 outline-none resize-none transition-all duration-200 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Price
                </label>

                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Enter price"
                  min="0"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Stock
                </label>

                <input
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  placeholder="Enter stock"
                  min="0"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                />
              </div>

            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Product Image
              </label>

              <div className="w-full border-2 border-dashed border-gray-300 rounded-xl p-5 bg-gray-50 hover:border-sky-400 transition-colors duration-200">

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#112236] file:text-white hover:file:bg-sky-600 file:cursor-pointer"
                />

                <p className="text-xs text-gray-400 mt-2">
                  Leave empty if you want to keep the current image.
                </p>

              </div>

              {frontendImage && (
                <div className="mt-5">

                  <p className="text-sm font-medium text-gray-600 mb-2">
                    Image Preview
                  </p>

                  <img
                    src={frontendImage}
                    alt={product.name}
                    className="w-40 h-40 sm:w-48 sm:h-48 object-cover rounded-xl border border-gray-200 shadow-sm"
                  />

                </div>
              )}

            </div>

            <div className="pt-3 flex flex-col sm:flex-row gap-3">

              <button
                type="button"
                onClick={() => navigate(-1)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-700 font-semibold hover:bg-gray-100 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
              >
                <MdArrowBack className="text-lg" />
                Back
              </button>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[#112236] text-white font-semibold shadow-sm hover:bg-sky-600 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                Update Product
              </button>

            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProduct;