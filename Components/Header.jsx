import React, { useState } from "react";
import { Menu, Globe } from "lucide-react"; // Example icons from lucide-react or similar library
import HeroSection from "./Hero";
import Sidebar from "./SideBar";

const Header = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);
  return (
    <div>
      <header className="p-4 border-b border-gray-100 flex justify-between items-center fixed top-0 left-0 right-0 bg-white z-10">
        {/* Left: Logo */}
        <div className="flex items-center space-x-2">
          {/* Replace with actual Airbnb logo component/SVG */}
          <span className="text-pink-600 text-2xl font-bold">airbnb</span>
        </div>

        {/* Center: Navigation Links (Host tools) */}
        <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <a href="#" className="hover:text-gray-900">
            Today
          </a>
          <a href="#" className="hover:text-gray-900">
            Calendar
          </a>
          <a href="#" className="hover:text-gray-900">
            Listings
          </a>
          <a href="#" className="hover:text-gray-900">
            Messages
          </a>
        </nav>

        {/* Right: User Menu */}
        <div className="flex items-center space-x-4">
          <button className="text-sm font-medium hover:bg-gray-100 px-3 py-1.5 rounded-full">
            Switch to travelling
          </button>

          <div className="flex items-center border border-gray-300 rounded-full p-2 space-x-2 shadow-sm hover:shadow-md cursor-pointer">
            <Globe className="w-5 h-5 text-gray-600" />
            {/* User profile icon */}

            <Menu
              onClick={openSidebar}
              className="w-5 h-5 text-gray-600 cursor-pointer"
            />
          </div>
        </div>
      </header>
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      <HeroSection />
    </div>
  );
};

export default Header;
