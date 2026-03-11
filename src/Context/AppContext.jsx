import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast";
import axios from "axios";

axios.defaults.baseURL =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";
axios.defaults.withCredentials = true;

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();
  const currency = import.meta.env.VITE_CURRENCY || "₹";

  const [user, setUser] = useState(null);
  const [isSeller, setIsSeller] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [showUserLogin, setShowUserLogin] = useState(false);
 const [Products, setProducts] = useState(dummyProducts);
  const [CartItems, setCartItems] = useState({});
  const [searchQuery, setSearchQuery] = useState("");

  // ✅ Fetch Seller Auth
  const fetchSeller = async () => {
    try {
      const { data } = await axios.get("/api/seller/is-auth");
      setIsSeller(data?.success === true);
    } catch {
      setIsSeller(false);
    } finally {
      setAuthLoading(false);
    }
  };

  
  // // fetch all products
const fetchProducts = async () => {
  try {
    const { data } = await axios.get("/api/product/list");

    if (data.success) {
      setProducts(data.Products);
    } else {
      setProducts(dummyProducts);
      toast.error(data.message);
    }
  } catch (error) {
    setProducts(dummyProducts);
    toast("Using Demo products");
  }
};

useEffect(() => {
  fetchSeller();
  fetchProducts();
}, []);


  // Cart helpers (unchanged)
  const addToCart = (itemId) => {
    const cart = structuredClone(CartItems);
    cart[itemId] = (cart[itemId] || 0) + 1;
    setCartItems(cart);
    toast.success("Added to Cart");
  };

  const clearCart = () => {
    setCartItems({});
  };

  const updateCartItem = (itemId, quantity) => {
    const cart = structuredClone(CartItems);
    quantity <= 0 ? delete cart[itemId] : (cart[itemId] = quantity);
    setCartItems(cart);
    toast.success("Cart Updated");
  };

  const removeFromCart = (itemId) => {
    const cart = structuredClone(CartItems);
    if (cart[itemId]) {
      cart[itemId] -= 1;
      if (cart[itemId] === 0) delete cart[itemId];
    }
    setCartItems(cart);
    toast.success("Removed from Cart");
  };

  const getCartCount = () =>
    Object.values(CartItems).reduce((a, b) => a + b, 0);

  const getCartAmount = () => {
    let total = 0;
    for (const id in CartItems) {
      const product = Products.find((p) => p._id === id);
      if (product) total += product.offerPrice * CartItems[id];
    }
    return Math.round(total * 100) / 100;
  };

  return (
    <AppContext.Provider
      value={{
        navigate,
        user,
        setUser,
        isSeller,
        setIsSeller,
        authLoading,
        showUserLogin,
        setShowUserLogin,
        Products,
        currency,
        CartItems,
        searchQuery,
        setSearchQuery,
        addToCart,
        updateCartItem,
        removeFromCart,
        getCartCount,
        getCartAmount,
        axios,
        clearCart,
        fetchProducts 
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
