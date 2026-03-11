import { useEffect, useState } from "react";
import { useAppContext } from "../Context/AppContext";
import { assets, dummyAddress } from "../assets/assets";
import emptycart from "../assets/emptyCart.png"
import toast from "react-hot-toast";

const Cart = () => {
  const {
    Products,
    currency,
    CartItems,
    removeFromCart,
    getCartCount,
    updateCartItem,
    navigate,
    getCartAmount,
    clearCart,
  } = useAppContext();

  const [placingOrder, setPlacingOrder] = useState(false);

  const [loading, setLoading] = useState(true);
  const [cartArray, setCartArray] = useState([]);
  const [addresses, setAddresses] = useState(dummyAddress);

  const [showAddress, setShowAddress] = useState(false);
  const [selectedAddress, setselectedAddress] = useState(dummyAddress[0]);
  const [paymentOption, setPaymentOption] = useState("COD");
  const cartAmount = getCartAmount();
  const tax = Number((cartAmount * 0.02).toFixed(2));
  const finalAmount = cartAmount + tax;

  const handlePlaceOrder = async () => {
    setPlacingOrder(true);

    await new Promise((res) => setTimeout(res, 1200));

    toast.success("Order placed successfully 🎉");
    clearCart();
    navigate("/order-success");

    setPlacingOrder(false);
  };

  const getCart = () => {
    let tempArray = [];

    for (const key in CartItems) {
      const foundProduct = Products.find((item) => item._id === key);
      if (CartItems[key] <= 0) continue;

      if (!foundProduct) continue;

      tempArray.push({
        ...foundProduct,
        quantity: CartItems[key],
      });
    }

    setCartArray(tempArray);
  };

  useEffect(() => {
    if (Products.length > 0 && CartItems) {
      getCart();
      setLoading(false);
    }
  }, [Products, CartItems]);

  if (loading) {
    return (
      <div className="mt-20 max-w-4xl mx-auto animate-pulse space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 bg-gray-200 rounded" />
        ))}
      </div>
    );
  }

  if (cartArray.length === 0) {
    return (
      <div className="mt-24 text-center">
        <img src={emptycart} alt="Empty Cart" className="w-xl h-auto mx-auto" />
        <h2 className="text-2xl font-semibold">Your cart is empty</h2>
      </div>
    );
  }

  return Products.length > 0 && CartItems ? (
    <div className="flex flex-col md:flex-row mt-16">
      <div className="flex-1 max-w-4xl">
        <h1 className="text-3xl font-medium mb-6">
          Shopping Cart{" "}
          <span className="text-sm text-primary">{getCartCount()} Items</span>
        </h1>

        <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
          <p className="text-left">Product Details</p>
          <p className="text-center">Subtotal</p>
          <p className="text-center">Action</p>
        </div>

        {cartArray.map((product) => (
          <div
            key={product._id}
            className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3"
          >
            <div className="flex items-center md:gap-6 gap-3">
              <div
                onClick={() => {
                  navigate(
                    `/Products/${product.category.toLowerCase()}/${product._id}`,
                  );
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded overflow-hidden"
              >
                <img
                  className="max-w-full h-full object-cover"
                  src={product.image[0]}
                  alt={product.name}
                />
              </div>
              <div>
                <p className="hidden md:block font-semibold">{product.name}</p>
                <div className="font-normal text-gray-500/70">
                  <p>
                    Weight: <span>{product.weight || "N/A"}</span>
                  </p>
                  <div className="flex items-center">
                    <p>Qty:</p>
                    <select
                      onChange={(e) =>
                        updateCartItem(product._id, Number(e.target.value))
                      }
                      value={CartItems[product._id]}
                      className="outline-none"
                    >
                      {Array.from({ length: 9 }, (_, i) => i + 1).map((qty) => (
                        <option key={qty} value={qty}>
                          {qty}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-center">
              {currency}
              {product.offerPrice * CartItems[product._id]}
            </p>

            <button
              onClick={() => removeFromCart(product._id)}
              className="cursor-pointer mx-auto"
            >
              <img
                src={assets.remove_icon}
                alt="remove"
                className="inline-block w-6 h-6"
              />
            </button>
          </div>
        ))}

        <button
          onClick={() => {
            navigate("/Products");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group cursor-pointer flex items-center mt-8 gap-2 text-primary font-medium"
        >
          <img
            className="group-hover:-translate-x-1 transition"
            src={assets.arrow_right_icon_colored}
            alt="arrow"
          />
          Continue Shopping
        </button>
      </div>

      <div className="max-w-90 w-full bg-gray-100/40 p-5 max-md:mt-16 border border-gray-300/70">
        <h2 className="text-xl md:text-xl font-medium">Order Summary</h2>
        <hr className="border-gray-300 my-5" />

        <div className="mb-6">
          <p className="text-sm font-medium uppercase">Delivery Address</p>
          <div className="relative flex justify-between items-start mt-2">
            <p className="text-gray-500">
              {selectedAddress
                ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state}, ${selectedAddress.country}`
                : "No address Found"}
            </p>
            <button
              onClick={() => setShowAddress(!showAddress)}
              className="text-primary hover:underline cursor-pointer"
            >
              Change
            </button>
            {showAddress && (
              <div className="absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full">
                {addresses.map((address, index) => (
                  <p
                    key={index}
                    onClick={() => {
                      setselectedAddress(address);
                      setShowAddress(false);
                    }}
                    className="text-gray-500 p-2 hover:bg-gray-100"
                  >
                    {address.street},{address.city},{address.state},
                    {address.country}
                  </p>
                ))}
                <p
                  onClick={() => navigate("/add-address")}
                  className="text-primary text-center cursor-pointer p-2 hover:bg-indigo-500/10"
                >
                  Add address
                </p>
              </div>
            )}
          </div>

          <p className="text-sm font-medium uppercase mt-6">Payment Method</p>

          <select
            value={paymentOption}
            onChange={(e) => setPaymentOption(e.target.value)}
            className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none"
          >
            <option value="COD">Cash On Delivery</option>
            <option value="Online">Online Payment</option>
          </select>
        </div>

        <hr className="border-gray-300" />

        <div className="text-gray-500 mt-4 space-y-2">
          <p className="flex justify-between">
            <span>Price</span>
            <span>
              {currency}
              {cartAmount}
            </span>
          </p>
          <p className="flex justify-between">
            <span>Shipping Fee</span>
            <span className="text-green-600">Free</span>
          </p>
          <p className="flex justify-between">
            <span>Tax (2%)</span>

            <span>
              {currency}
              {tax}
            </span>
          </p>
          <p className="flex justify-between text-lg font-medium mt-3">
            <span>Total Amount:</span>

            <span>
              {currency}
              {finalAmount}
            </span>
          </p>
        </div>
        <button
          onClick={() => {
            //Stop everything if no address
            if (!selectedAddress) {
              toast.error("Please select a delivery address");
              return;
            }

            //ONLINE PAYMENT → NO LOADING, NO API
            if (paymentOption === "Online") {
              const orderData = {
                amount: finalAmount,
                cartItems: cartArray,
                address: selectedAddress,
                paymentMethod: "Online",
              };

              sessionStorage.setItem("pendingOrder", JSON.stringify(orderData));

              navigate("/online-payment");
              return;
            }

            // ONLY COD reaches here
            handlePlaceOrder();
          }}
          disabled={placingOrder || cartArray.length === 0}
          className={`w-full py-3 mt-6 text-white font-medium transition ${
            placingOrder || cartArray.length === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-primary hover:bg-primary-dull"
          }`}
        >
          {placingOrder ? "Proceeding...." : "Place Order"}
        </button>
      </div>
    </div>
  ) : null;
};

export default Cart;
