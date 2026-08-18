import React from "react";
import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Admin from "./pages/Admin";
import ManageProduct from "./components/ManageProduct";
import EditProduct from "./components/EditProduct";
import Cart from "./pages/Cart";
import Shops from "./pages/Shops";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ViewDetails from "./pages/ViewDetails";
import CheckOut from "./pages/CheckOut";
import ViewProfile from "./pages/ViewProfile";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy-policy" element={<Privacy />} />
      <Route path="/admin-dashbored" element={<Admin />}/>
      <Route path="/manage-product/:productId" element={<ManageProduct />}/>
      <Route path="manage-product/editProduct/:productId" element={<EditProduct />}/>
      <Route path="/cart" element={<Cart />} />
      <Route path="/shop" element={<Shops />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/product/:id" element={<ViewDetails />} />
      <Route path="/checkout" element={<CheckOut />} />
      <Route path="/profile" element={<ViewProfile />} />

    </Routes>
  );
};

export default App;