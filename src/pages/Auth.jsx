import React, { useState } from "react";
import { Link } from "lucide-react";
import { FaServer } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
const Auth = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  return (
    <>
      <div className="flex items-center justify-center h-screen">
        <div className="w-full max-w-xl mx-auto p-12 shadow">
          <div
            onClick={() => navigate("/")}
            className="flex items-center justify-center gap-2 mb-12 mx-auto cursor-pointer"
          >
            <FaServer className="text-primary text-2xl" />
            <span className="text-3xl text-dark font-bold ">ElitHosting</span>
          </div>

          <div>
            <h1 className="text-3xl text-dark font-bold text-center">
              {isLogin ? " Sign In" : " Sign Up"}
            </h1>

            {/* Full Name Field */}

            {!isLogin && (
              <div className="mb-4">
                <label htmlFor="" className="block mb-2 text-dark/80">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full px-6 py-2 border border-primary rounded outline-none placeholder:text-sm placeholder:text-dark/80"
                />
              </div>
            )}

            {/* Email Field  */}
            <div className="mb-4">
              <label htmlFor="" className="block mb-2 text-dark/80">
                Email Address
              </label>
              <input
                type="text"
                className="w-full px-6 py-2 border border-primary rounded outline-none placeholder:text-sm placeholder:text-dark/80"
              />
            </div>

            {/*  Password Field */}
            <div className="mb-4">
              <label htmlFor="" className="block mb-2 text-dark/80">
                Password
              </label>
              <input
                type="password"
                className="w-full px-6 py-2 border border-primary rounded outline-none placeholder:text-sm placeholder:text-dark/80"
              />
            </div>

            {!isLogin && (
              <div>
                <label htmlFor="" className="block mb-2 text-dark/80">
                  Confirm Password
                </label>
                <input
                  type="password"
                  className="w-full mb-6 px-6 py-2 border border-primary rounded outline-none placeholder:text-sm placeholder:text-dark/80"
                />
              </div>
            )}

            {/* Forget and Remember Field  */}
            {isLogin && (
              <div className="mb-4 flex items-center justify-between text-dark/80">
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 rounded" />
                  Remember Me
                </div>

                <a
                  href="#"
                  className="text-primary hover:underline font-semibold"
                >
                  Forget Password
                </a>
              </div>
            )}

            <button className="w-full bg-primary text-white font-semibold px-6 py-2.5 rounded cursor-pointer">
              Login
            </button>
            <p className="text-dark font-semibold text-center mt-2">
              {isLogin
                ? " Have no account yet ?"
                : "You already have an account"}
              <span
                className="text-primary hover-underline font-bold ml-2 cursor-pointer"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? "Sign Up" : "Login"}
              </span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Auth;
