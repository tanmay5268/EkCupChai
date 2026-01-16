import { FiChevronDown } from "react-icons/fi";
import React from "react";
import { FaAndroid, FaApple, FaRegHeart } from "react-icons/fa";
import { FiHelpCircle,FiX,FiMenu,FiSearch } from "react-icons/fi";
import logo from "../assets/logo.png";
const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isHamburgerOpen, setIsHamburgerOpen] = React.useState(false);
  return (
    <>
      <nav className=" fixed top-0 h-18 left-0 w-full flex items-center justify-between py-2 md:py-4 px-4 sm:px-6 bg-white border-b border-gray-100 z-100">
        {/* below code for Mobile view */}
        <div className="flex items-center justify-between w-full md:hidden">
          {/* Left: Hamburger + Logo */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsHamburgerOpen(!isHamburgerOpen)}
              className="text-2xl text-gray-900"
            >
              {isHamburgerOpen ? <FiX /> : <FiMenu />}
            </button>
            <img src={logo} alt="logo" className="w-9 h-9 mb-2 object-contain" />
          </div>

          {/* Right: Login/Signup */}
          <div className="flex items-center gap-1">
            <a href="/login" className="text-xs font-bold text-gray-900">
              Log in
            </a>
            <a
              href="/signup"
              className="bg-chaiBrown text-white text-xs font-bold px-3 py-1 rounded-full"
            >
              Sign up
            </a>
          </div>
        </div>
        {/* Below Code for Desktop view */}
        {/* left */}
        <div className="items-center gap-9 text-base font-bold text-gray-900 hidden md:flex">
          <a href="#" className="text-xl hover:text-chaiBrown transition">
            FAQ
          </a>
          <a
            href="#"
            className=" text-xl hover:text-chaiBrown transition flex items-center gap-1"
          >
            Wall Of <FaRegHeart className="ml-1"></FaRegHeart>
          </a>
          <div className="relative z-101">
            <div
              onClick={() => {
                setIsOpen(!isOpen);
              }}
              className="text-xl hover:text-chaiBrown transition flex items-center gap-1 cursor-pointer"
            >
              <span>Reasources</span>
              <FiChevronDown className="text-chaiBrown" />
            </div>
            {isOpen && (
              <div className="absolute top-10 left-0 w-52 bg-white shadow-xl rounded-xl p-4 space-y-4 border border-gray-200 z-105 flex-wrap flex">
                <a
                  className="flex justify-between items-center gap-2 font-bold text-sm hover:text-chaiBrown"
                  href="#"
                >
                  <FiHelpCircle className="text-lg"></FiHelpCircle>
                  <span>Help Center</span>
                </a>
                <a
                  className="flex justify-between items-center gap-2 font-bold text-sm hover:text-chaiBrown"
                  href="#"
                >
                  <FaApple className="text-lg"></FaApple>
                  <span>iOS App</span>
                </a>
                <a
                  className="flex justify-between items-center gap-2 font-bold text-sm hover:text-chaiBrown"
                  href="#"
                >
                  <FaAndroid className="text-lg"></FaAndroid>
                  <span>Android App</span>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* center */}
        <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2">
          <div className="flex gap-2 items-center">
            <img
              src={logo}
              alt="Logo"
              className="mb-2 w-15 object-contain h-15"
            />
            <h1 className="logo-font text-xl text-chaiBrown leading-none pt-1">
              Ek Cup Chai
            </h1>
          </div>
        </div>
        {/* right */}
        <div className="hidden md:flex items-center gap-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search creators"
              className="bg-gray-100 text-sm px-4 py-2 pl-10 rounded-full placeholder:text-gray-500"
            />
            {/* <FiSearch className="absolute left-3 top-2.5 text-gray-500 text-base" /> */}
            <FiSearch className="absolute left-3 top-2.5 text-gray-500 text-base"></FiSearch>
          </div>
          <a
            href="/login"
            className="text-base font-bold text-gray-900 hover:text-chaiBrown transition"
          >
            Log in
          </a>
          <a
            href="/signup"
            className="bg-chaiBrown text-white font-bold text-base px-5 py-2 rounded-full hover:opacity-90 transition"
          >
            Sign up
          </a>
        </div>
      </nav>
      {isHamburgerOpen && (
        <div className="fixed top-0 left-0 w-full h-full bg-white z-99 flex flex-col gap-6 p-6 pt-20 text-gray-900 text-lg font-semibold animate-slideIn overflow-y-auto">
          <a href="#" className="hover:text-chaiBrown">
            FAQ
          </a>
          <a href="#" className="hover:text-chaiBrown flex items-center gap-2">
            Wall of <FaRegHeart className="text-chaiBrown" />
          </a>
          <div className="flex flex-col gap-2">
            <span className="text-gray-500 text-sm">Resources</span>
            <a
              href="#"
              className="hover:text-chaiBrown flex items-center gap-2"
            >
              <FiHelpCircle />
              Help Center
            </a>
            <a
              href="#"
              className="hover:text-chaiBrown flex items-center gap-2"
            >
              <FaApple />
              iOS App
            </a>
            <a
              href="#"
              className="hover:text-chaiBrown flex items-center gap-2"
            >
              <FaAndroid />
              Android App
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
