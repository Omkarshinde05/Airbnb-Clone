import { Globe, HelpCircle, Menu, Search } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import LoginPage from "./LoginPage";

function Navbar1({ onClose }) {
  const [showHostModal, setShowHostModal] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [showSearchBar, setShowSearchBar] = useState(true);
  const [showCalendar, setShowCalendar] = useState(false);
  const [login, setLogin] = useState(false);
  const handleWhenClick = () => {
    setShowCalendar(!showCalendar); // Toggle popup
  };

  const handleClose = () => {
    setShowCalendar(false); // Close popup when user clicks outside
  };

  // 🧠 Detect screen size changes dynamically
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div>
      {/* ✅ Navbar starts exactly at left edge */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50 bg-gradient-to-t from-white-200 to-white-50">
        <div className="flex justify-between items-center px-8 py-4">
          {/* Left: Logo */}
          <div className="flex items-center space-x-2">
            <img
              src="https://pluspng.com/img-png/airbnb-logo-png-airbnb-logo-1600.png"
              alt="airbnb"
              className="h-11"
            />
          </div>

          {/* Middle: Search Bar */}
          <div className="flex items-center justify-between bg-white shadow-md rounded-full px-4 py-2 w-fit border hover:shadow-lg transition duration-200">
            {/* Left Section */}
            <div className="flex items-center space-x-2 pr-3 border-r">
              <img
                src="https://cdn-icons-png.flaticon.com/512/69/69524.png"
                alt="home"
                className="w-6 h-6"
              />
              <span className="text-gray-700 font-medium text-sm">
                Anywhere
              </span>
            </div>

            {/* Middle Section */}
            <div
              className="px-3 border-r cursor-pointer"
              onClick={handleWhenClick}
            >
              <span className="text-gray-700 font-medium text-sm">Anytime</span>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-3 pl-3">
              <span className="text-gray-700 font-medium text-sm">
                Add guests
              </span>
              <button className="bg-[#FF385C] text-white p-2 rounded-full hover:bg-[#e43150] transition duration-200">
                <Search size={16} />
              </button>
            </div>
          </div>

          {/* Right: Menu */}
          <div
            className="flex items-center space-x-4 relative"
            ref={dropdownRef}
          >
            {!isMobile && (
              <button
                onClick={() => setShowHostModal(true)}
                className="text-gray-700 hover:text-gray-900 font-medium cursor-pointer"
              >
                Become a host
              </button>
            )}

            {!isMobile && (
              <div className="p-2 bg-gray-100 rounded-full cursor-pointer">
                <Globe className="h-5 w-5" />
              </div>
            )}

            {/* Menu Icon */}
            <div
              className="p-2 bg-gray-100 rounded-full cursor-pointer relative"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <Menu className="h-5 w-5" />
            </div>

            {/* Dropdown Menu */}
            {showDropdown && (
              <div className="absolute top-12 right-0 bg-white shadow-xl rounded-2xl w-64 py-3 text-gray-800 z-50">
                <div className="flex items-center px-4 py-2 hover:bg-gray-100 rounded-lg cursor-pointer">
                  <HelpCircle className="h-4 w-4 mr-2" />
                  <span>Help Centre</span>
                </div>
                <hr className="my-2" />
                <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  <button
                    onClick={() => setShowHostModal(true)}
                    className="font-semibold cursor-pointer"
                  >
                    Become a host
                  </button>
                  <p className="text-sm text-gray-500">
                    It’s easy to start hosting and earn extra income.
                  </p>
                </div>
                <hr className="my-2" />
                <Link to="/header">
                  <button className="px-4 py-2 w-full text-left hover:bg-gray-100 cursor-pointer">
                    Refer a host
                  </button>
                </Link>
                <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Find a co-host
                </div>
                <hr className="my-2" />
                <button
                  onClick={() => setLogin(true)}
                  className="bg-red-500 text-white rounded-[20px] px-4 py-2 cursor-pointer"
                >
                  Log in or sign up
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
      
    </div>
  );
}

export default Navbar1;
