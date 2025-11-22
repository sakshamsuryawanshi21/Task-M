import React from "react";
import { MdLogout } from "react-icons/md";
import { logout } from "../../api/Tusk";

const Navbar = () => {
  const handleLogout = () => {
    logout(); // uses the function in Tusk.js
  };

  return (
    <div className="w-full h-16 bg-[#0F1629] border-b border-white/10 flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold text-white">Tasks</h1>

      <button
        onClick={handleLogout}
        className="p-2 bg-[#1A2238] rounded-full hover:bg-[#24304D] transition"
        title="Logout"
      >
        <MdLogout size={18} className="text-gray-300" />
      </button>
    </div>
  );
};

export default Navbar;
