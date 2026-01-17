import React from "react";
import logo from "../assets/logo.png";
const Login = () => {
  return (
    <div>
      <nav className=" fixed top-0 h-18 left-0 w-full flex items-center justify-between py-2 md:py-4 px-4 sm:px-6 bg-white z-100 border-b border-gray-200">
        <img
          src={logo}
          alt="Logo"
          className="mb-2 w-15 object-contain h-13 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110"
        />
        <div className="font-extrabold hover:text-chaiBrown">
          <h1>
            Don't have an account?{" "}
            <a className="underline transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110" href="/signup">
              SignUp
            </a>
          </h1>
        </div>
      </nav>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 pt-20">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
          <h2 className="text-2xl text-center font-bold mb-6 text-chaiBrown">Login</h2>
          <form>
            <div className="mb-4">
              <label
                htmlFor="email"
                className="block text-gray-700 font-semibold mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-chaiBrown"
                placeholder="Enter your email"
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="password"
                className="block text-gray-700 font-semibold mb-2"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-chaiBrown"
                placeholder="Enter your password"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-chaiBrown text-white font-bold py-2 px-4 rounded-lg hover:opacity-90 transition"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
