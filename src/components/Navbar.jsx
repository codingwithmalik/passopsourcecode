import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-slate-800 flex justify-around items-center px-4 py-2 h-12 text-amber-300">
      <h1 className="logo font-bold text-2xl text-white">
        <span className="text-amber-400">&lt;</span>Pass
        <span className="text-amber-400">OP/&gt;</span>
      </h1>
      <button className="text-black bg-amber-300  py-0.5 px-1  flex justify-center items-center text-xl font-bold gap-1 rounded-full hover:scale-105 hover:font-bold hover:shadow-lg hover:shadow-amber-300/50 transition-all duration-200 ease-in-out uppercase ring-2 ring-amber-500">
        <img
          src="https://imgs.search.brave.com/zszJNSvqAjSPXVIrXOS0CiX7Erkh4v5qRrmvyeK6SGU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3ZncmVwby5jb20v/c2hvdy8zMDM2MTUv/Z2l0aHViLWljb24t/MS1sb2dvLnN2Zw"
          alt="GitHub Logo"
          className="w-8 cursor-pointer bg-transparent  "
        />
        <span className="text-black pr-2">Github</span>
      </button>
    </nav>
  );
};

export default Navbar;
