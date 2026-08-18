import { createContext, useContext, useEffect, useState } from "react";
import { AuthDataContext } from "./AuthContext.jsx";
import axios from "axios";

export const ProductDataContext = createContext();

const ProductContext = ({ children }) => {
  const { serverUrl } = useContext(AuthDataContext);

  const [activePage, setActivePage] = useState("dashboard");
  const [productData, setProductData] = useState(null);
  const [myProducts, setMyProducts] = useState(null);

  const value = {
    serverUrl,
    productData,setProductData,
    activePage,setActivePage,
    myProducts, setMyProducts
  };

  const getAllProducts = async() => {
    try {
      const result = await axios.get(`${serverUrl}/api/products/all-products`,{withCredentials:true})
      setProductData(result.data.products)
    } catch (error) {
      console.log(
        "Get products error:",error.response?.data?.message || error.message
      );
    }
  }


  const getMyProducts = async()=> {
    try {
      const result = await axios.get(`${serverUrl}/api/products/admin-dashborad`,{withCredentials:true});
      setMyProducts(result.data.products)
    } catch (error) {
    console.log(
      "Get my products error:",
      error.response?.data?.message || error.message
    );
    }
  }

  useEffect(() => {
    getAllProducts();
    getMyProducts();
  }, []);

  return (
    <ProductDataContext.Provider value={value}>
      {children}
    </ProductDataContext.Provider>
  );
};

export default ProductContext;