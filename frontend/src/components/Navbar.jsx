import React from "react";

export default function Navbar({ isSidebarOpen }) {
  return (
    <nav
      className={`fixed top-0 h-16 flex justify-between items-center px-6 py-3 bg-[0D0D0D] text-gray-100 shadow-md transition-all duration-300 z-30 ${
        isSidebarOpen ? "ml-64 w-[calc(100%-16rem)]" : "w-full ml-0"
      }`}
    >
      {/* Brand */}
      <h1 className="text-2xl font-extrabold tracking-wide text-white font-[Poppins] ml-12">
        Cipher<span className="text-indigo-400">Schools</span>
      </h1>

      {/* Right-side buttons */}
      <div className="flex items-center gap-4">
        <button className="px-5 py-2 text-sm font-medium bg-transparent border border-gray-600 hover:border-gray-700 hover:text-slate-300 transition hover:cursor-pointer">
          Login
        </button>
        <button className="px-5 py-2 text-sm font-medium bg-white hover:bg-slate-100 text-black transition hover:cursor-pointer">
          Sign Up
        </button>
      </div>
    </nav>
  );
}