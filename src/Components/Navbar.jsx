import React, { useState } from "react";
import { FaServer, FaBars } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";
const Navbar = () => {
  const location = useLocation();
  const [showMenu, setShowMenu] = useState(false);
  return (
    <>
      <div className="w-full bg-white fixed z-50 shadow">
        <div className="flex items-center justify-between px-6 sm:px-12 md:px-24 py-8">
          {/* Menu item  */}
          <div className="flex items-center space-x-6">
            <Link className="flex items-center gap-2" to={"/"}>
              <FaServer className="text-primary text-2xl" />
              <span className="text-2xl font-bold text-dark">Elithosting</span>
            </Link>

            <div className="hidden md:flex items-center space-x-6 font-semibold text-dark ml-6">
              <Link
                to={"/"}
                className={location.pathname === "/" ? "text-primary" : ""}
              >
                Home
              </Link>
              <Link
                to={"/hosting"}
                className={
                  location.pathname === "/hosting" ? "text-primary" : ""
                }
              >
                Hoisting
              </Link>
              <Link
                to={"/domain"}
                className={
                  location.pathname === "/domain" ? "text-primary" : ""
                }
              >
                Domain
              </Link>
              <Link
                to={"/about"}
                className={location.pathname === "/about" ? "text-primary" : ""}
              >
                About
              </Link>
              <Link
                to={"contact"}
                className={
                  location.pathname === "/contact" ? "text-primary" : ""
                }
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Auth button */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to={"/auth"}
              className="text-dark font-semibold rounded cursor-pointer "
            >
              Login
            </Link>
            <Link
              to={"/auth"}
              className="px-6 py-2.5 bg-primary text-white font-semibold rounded cursor-pointer"
            >
              Sign up
            </Link>
          </div>

          {/* Mobile  */}
          <div className="md:hidden z-20">
            {showMenu ? (
              <X
                onClick={() => {
                  setShowMenu(!showMenu);
                }}
                size={30}
              />
            ) : (
              <FaBars
                onClick={() => {
                  setShowMenu(!showMenu);
                }}
                size={30}
              />
            )}
          </div>
        </div>

        {showMenu && (
          <div className="md:hidden flex flex-col items-center justify-center space-y-6 font-semibold text-white fixed w-64  h-screen bg-primary top-0 right-0">
            <Link
              to={"/"}
              onClick={() => {
                setShowMenu(!showMenu);
              }}
            >
              Home
            </Link>
            <Link
              to={"/hosting"}
              onClick={() => {
                setShowMenu(!showMenu);
              }}
            >
              Hoisting
            </Link>
            <Link
              to={"/domain"}
              onClick={() => {
                setShowMenu(!showMenu);
              }}
            >
              Domain
            </Link>
            <Link
              to={"/about"}
              onClick={() => {
                setShowMenu(!showMenu);
              }}
            >
              About
            </Link>
            <Link
              to={"contact"}
              onClick={() => {
                setShowMenu(!showMenu);
              }}
            >
              Contact
            </Link>

            <div className="flex items-center space-x-6">
              <Link
                to={"/auth"}
                className="text-white text-2xl font-semibold rounded cursor-pointer "
              >
                Login
              </Link>
              <Link
                to={"/auth"}
                className="px-6 py-2.5 text-2xl  text-white font-semibold rounded cursor-pointer"
              >
                Sign up
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;
