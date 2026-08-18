import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";
import axios from "axios";
import { AuthDataContext } from "./AuthContext";

export const CartDataContext = createContext();

const CartContext = ({ children }) => {
  const { serverUrl, userData } = useContext(AuthDataContext);

  const [cartData, setCartData] = useState(null);

  const getCart = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/cart/getcart`, {
        withCredentials: true,
      });

      setCartData(result.data.cart);
    } catch (error) {
      console.log(
        "GET CART ERROR:",
        error.response?.data?.message || error.message
      );
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/cart/addtocart`,
        {
          productId,
          quantity,
        },
        {
          withCredentials: true,
        }
      );

      setCartData(result.data.cart);

      return result.data;
    } catch (error) {
      console.log(
        "ADD TO CART ERROR:",
        error.response?.data?.message || error.message
      );

      throw error;
    }
  };

  const updateCartQuantity = async (productId, quantity) => {
    try {
      const result = await axios.put(
        `${serverUrl}/api/cart/update`,
        {
          productId,
          quantity,
        },
        {
          withCredentials: true,
        }
      );

      setCartData(result.data.cart);

      return result.data;
    } catch (error) {
      console.log(
        "UPDATE CART ERROR:",
        error.response?.data?.message || error.message
      );

      throw error;
    }
  };

  const removeProduct = async (productId) => {
    try {
      if (!productId) {
        console.log("Product ID is missing");
        return;
      }

      const result = await axios.delete(
        `${serverUrl}/api/cart/delete/${productId}`,
        {
          withCredentials: true,
        }
      );

      setCartData(result.data.cart);

      return result.data;
    } catch (error) {
      console.log(
        "REMOVE FROM CART ERROR:",
        error.response?.data?.message || error.message
      );

      throw error;
    }
  };

  useEffect(() => {
    if (userData) {
      getCart();
    } else {
      setCartData(null);
    }
  }, [userData]);

  const value = {
    cartData,
    setCartData,
    getCart,
    addToCart,
    updateCartQuantity,
    removeProduct,
  };

  return (
    <CartDataContext.Provider value={value}>
      {children}
    </CartDataContext.Provider>
  );
};

export default CartContext;