import React from "react";

import Navbar from "./Components/Navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./Pages/Home";
import { Toaster } from "react-hot-toast";
import Footer from "./Components/Footer";
import Login from "./Components/Login";
import { useAppContext } from "./Context/AppContext";
import AllProducts from "./Pages/AllProducts";
import ProductCategory from "./Pages/ProductCategory";
import ProductDetails from "./Pages/ProductDetails";
import Cart from "./Pages/Cart";
import Addaddress from "./Pages/Addaddress";
import MyOrders from "./Pages/MyOrders";
import SellerLogin from "./Components/seller/SellerLogin";
import SellerLayout from "./Pages/seller/SellerLayout";
import AddProduct from "./Pages/seller/AddProduct";
import Productlist from "./Pages/seller/Productlist";
import Order from "./Pages/seller/Order";
import OrderSuccess from "./Components/OrderSuccess";
import OnlinePayment from "./Pages/OnlinePayment";
import DeliveryInformation from "./Pages/DeliveryInformation";

const App = () => {
  const isSellerPath = useLocation().pathname.includes("seller");

  const { showUserLogin, isSeller } = useAppContext();

  return (
    <>
      <div className="text-default min-h-screen text-gray-700 bg-white">
        {isSellerPath ? null : <Navbar />}
        {showUserLogin ? <Login /> : null}

        <Toaster />
        <div
          className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<AllProducts />} />
            <Route path="/products/:category" element={<ProductCategory />} />
            <Route path="/delivery-information" element={<DeliveryInformation />} />
            <Route
              path="/products/:category/:id"
              element={<ProductDetails />}
            />
            <Route path="/cart" element={<Cart />} />
            <Route path="/add-address" element={<Addaddress />} />

            <Route path="/online-payment" element={<OnlinePayment />} />
            <Route path="/order-success" element={<OrderSuccess />} />

            <Route path="/MyOrders" element={<MyOrders />} />
            <Route
              path="/seller"
              element={isSeller ? <SellerLayout /> : <SellerLogin />}
            >
              <Route index element={isSeller ? <AddProduct /> : null} />
              <Route path="product-list" element={<Productlist />} />
              <Route path="orders" element={<Order />} />
            </Route>
          </Routes>
        </div>
        {!isSellerPath && <Footer />}
        {/* <Footer/> */}
      </div>
    </>
  );
};

export default App;
