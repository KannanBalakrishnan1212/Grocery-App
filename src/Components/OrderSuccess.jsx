import { useEffect } from "react";
import { useAppContext } from "../Context/AppContext";
import successImg from "../assets/success.png";

const OrderSuccess = () => {
  const { navigate } = useAppContext();

  useEffect(() => {
    window.history.pushState(null, "", window.location.href);
    window.onpopstate = () => navigate("/Home");

    return () => {
      window.onpopstate = null;
    };
  }, [navigate]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <img src={successImg} alt="Order placed successfully" className="w-32 mb-6" />

      <h1 className="text-3xl font-semibold text-green-600">
        Order Placed Successfully!
      </h1>

      <p className="text-gray-500 mt-3 max-w-md">
        Thank you for your purchase. Your order has been confirmed and will be delivered soon.
      </p>

      <div className="flex gap-4 mt-8">
        <button
          onClick={() => navigate("/")}
          className="bg-primary text-white px-6 py-3 rounded hover:bg-primary-dull transition"
        >
          Go to Home
        </button>

        <button
          onClick={() => navigate("/Products")}
          className="border border-primary text-primary px-6 py-3 rounded hover:bg-primary/10 transition"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;
