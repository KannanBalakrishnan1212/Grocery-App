import React from "react";
import { useAppContext } from "../Context/AppContext";

const Login = () => {

  const {setShowUserLogin, setUser} = useAppContext()
  const [mode, setMode] = React.useState("login");

  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    password: "",
  });

  const onSubmitHandler = async (event)=>{
     event.preventDefault();  
     setUser({
      email:"test@allet1225@gmail.com",
      name:"Allet"
     })
     setShowUserLogin(false)
  }


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  if (mode === "login") {
    // Perform login
    setUser({
      email: formData.email,
      name: formData.name || "User",
    });
  } else {
    // Perform register
    setUser({
      email: formData.email,
      name: formData.name,
    });
  }

  setShowUserLogin(false);
};


  const toggleMode = () => {
    setMode((prev) => (prev === "login" ? "register" : "login"));
    setFormData({ name: "", email: "", password: "" });
  };

  return (
    <div onClick={()=> setShowUserLogin(false)} className="fixed inset-0 z-30 flex items-center justify-center bg-black/50 text-sm text-gray-600">
      <form onSubmit={onSubmitHandler} onClick={(e)=>e.stopPropagation()}
        onSubmit={handleSubmit}
        className="sm:w-[350px] w-full text-center border border-gray-300/60 rounded-2xl px-8 bg-white"
      >
        <h1 className="text-primary text-3xl mt-10 font-medium">
          {mode === "login" ? "Login" : "Sign up"}
        </h1>

        <p className="text-gray-500 text-sm mt-2">
          Please sign in to continue
        </p>

        {mode !== "login" && (
          <div className="flex items-center mt-6 w-full border h-12 rounded-full pl-6 gap-2">
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="outline-none w-full"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
        )}

        <div className="flex items-center mt-4 w-full border h-12 outline-primary rounded-full pl-6 gap-2">
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="outline-none w-full"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex items-center mt-4 w-full border h-12 rounded-full pl-6 gap-2">
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="outline-none w-full"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mt-4 text-left">
          <button type="button" className="text-primary-dull text-sm">
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          className="mt-3 w-full h-11 rounded-full text-white bg-primary hover:opacity-90"
        >
          {mode === "login" ? "Login" : "Sign up"}
        </button>

        <p className="text-gray-500 text-sm mt-3 mb-11">
          {mode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <span
            onClick={toggleMode}
            className="text-primary cursor-pointer hover:text-primary-dull"
          >
            Click here
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
