import React, { useState, useEffect, useRef } from "react";
import { Search, Globe, Menu, HelpCircle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import AirbnbHostModal from "./Becomehost";
import CalendarPopup from "./CalendarPopup";

export default function AirbnbNavbar({ onSearch }) {
  const location = useLocation();
  const [showHostModal, setShowHostModal] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [showSearchBar, setShowSearchBar] = useState(true);
  const [searchBar, setSearchBar] = useState(true);
  const [showCalendar, setShowCalendar] = useState(false);
  const [searchPlace, setSearchPlace] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // Detect which tab is active by pathname
  const isHome = location.pathname === "/" || location.pathname === "/home";
  const isExperiences =
    location.pathname === "/edata" || location.pathname === "/experiences";
  const isServices = location.pathname === "/services";

  // Handle selecting dates from CalendarPopup
  const handleCalendarSelect = (start, end) => {
    setStartDate(start);
    setEndDate(end);
    setShowCalendar(false);
  };

  // Submit / pass search data to parent
  const handlerUser = (e) => {
    e?.preventDefault();
    const combinedData = {
      place: searchPlace,
      startDate,
      endDate,
    };
    onSearch?.(combinedData);
    setSearchPlace("");
  };

  const handleOnChange = (e) => {
    const v = e.target.value;
    setSearchPlace(v);
    if (v.trim() === "") onSearch?.("");
  };

  const handleWhenClick = () => setShowCalendar((s) => !s);
  const handleClose = () => setShowCalendar(false);

  // Combine scroll effects into one
  useEffect(() => {
    const onScroll = () => {
      const hide = window.scrollY > 80;
      setShowSearchBar(!hide);
      setSearchBar(!hide);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Resize listener for mobile detection
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Click outside to close dropdown
  useEffect(() => {
    const onDocClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div className="relative">
      {!isMobile ? (
        <nav className="fixed top-0 left-0 right-0 w-full bg-white shadow-sm z-50">
          <div className="w-full">
            <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 py-3">
              {/* Left: Logo */}
              <div className="flex items-center space-x-3">
                <Link to="/">
                  <img
                    src="https://logodownload.org/wp-content/uploads/2016/10/airbnb-logo-2-1.png"
                    alt="airbnb"
                    className="h-10"
                  />
                </Link>
              </div>

              {/* Middle: Tabs */}
              <div className="flex items-center space-x-8">
                {/* HOME */}
                <div className="flex flex-col items-center cursor-pointer">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/69/69524.png"
                    alt="home"
                    className="h-6"
                  />
                  <Link to="/">
                    <span
                      className={`text-sm font-medium ml-3 pb-1 ${
                        isHome
                          ? "border-b-2 border-black"
                          : "border-b-2 border-transparent"
                      } transition-colors`}
                    >
                      Homes
                    </span>
                  </Link>
                </div>

                {/* EXPERIENCES */}
                <div className="flex flex-col items-center cursor-pointer">
                  <img
                    src="https://i.pinimg.com/736x/cd/5a/81/cd5a81ab916517021f6b09402e0269ad.jpg"
                    alt="exp"
                    className="h-8 w-8"
                  />
                  <Link to="/edata">
                    <span
                      className={`text-sm font-medium ml-3 pb-1 ${
                        isExperiences
                          ? "border-b-2 border-black"
                          : "border-b-2 border-transparent"
                      } transition-colors`}
                    >
                      Experiences
                    </span>
                  </Link>
                </div>

                {/* SERVICES */}
                <div className="flex flex-col items-center cursor-pointer">
                  <img
                    src="https://ezeeport.com/wp-content/uploads/2023/12/call-bell.jpg"
                    alt="services"
                    className="h-6"
                  />
                  <Link to="/services">
                    <span
                      className={`text-sm font-medium ml-1 pb-1 ${
                        isServices
                          ? "border-b-2 border-black"
                          : "border-b-2 border-transparent"
                      } transition-colors`}
                    >
                      Services
                    </span>
                  </Link>
                </div>
              </div>

              {/* Right: Icons & menu */}
              <div
                className="flex items-center space-x-4 relative"
                ref={dropdownRef}
              >
                <button
                  onClick={() => setShowHostModal(true)}
                  className="text-gray-700 hover:text-gray-900 font-medium"
                >
                  Become a host
                </button>

                <div className="p-2 bg-gray-100 rounded-full cursor-pointer">
                  <Globe className="h-5 w-5" />
                </div>

                <div
                  className="p-2 bg-gray-100 rounded-full cursor-pointer relative"
                  onClick={() => setShowDropdown((s) => !s)}
                  aria-haspopup="true"
                  aria-expanded={showDropdown}
                >
                  <Menu className="h-5 w-5" />
                </div>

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
                      <button className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                        Refer a host
                      </button>
                    </Link>

                    <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                      Find a co-host
                    </div>

                    <Link to="/mylist">
                      <button className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                        My List
                      </button>
                    </Link>

                    <hr className="my-2" />

                    <div className="px-4 py-2 hover:bg-gray-100 font-medium">
                      <Link to="/login">
                        <button className="bg-red-500 text-white rounded-[20px] px-4 py-2 cursor-pointer">
                          Log in or sign up
                        </button>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Search Bar (centered below the nav content) */}
          {showSearchBar && (
            <form onSubmit={handlerUser} className="w-full">
              <div className="flex justify-center py-4">
                <div className="flex items-center bg-white rounded-full shadow-md px-6 py-3 space-x-4 w-[60%] max-w-3xl">
                  <div className="flex-1 border-r pr-4">
                    <p className="text-xs font-semibold text-black-600">
                      Where
                    </p>
                    <input
                      type="text"
                      placeholder="Search destinations"
                      className="w-full text-sm text-gray-800 focus:outline-none"
                      value={searchPlace}
                      onChange={handleOnChange}
                    />
                  </div>

                  <div
                    className="flex-1 border-r pr-4 cursor-pointer"
                    onClick={handleWhenClick}
                  >
                    <button
                      type="button"
                      className="text-xs font-semibold text-black-600"
                    >
                      When
                    </button>
                    <input
                      type="text"
                      placeholder="Add dates"
                      className="w-full text-sm text-gray-800 focus:outline-none"
                      readOnly
                    />
                  </div>

                  <div className="flex-1 flex justify-between items-center">
                    <div>
                      <p className="text-xs font-semibold text-black-600">
                        Who
                      </p>
                      <input
                        type="text"
                        placeholder="Add guests"
                        className="w-full text-sm text-gray-800 focus:outline-none"
                      />
                    </div>

                    <button
                      className="bg-rose-500 text-white p-3 rounded-full cursor-pointer"
                      type="submit"
                    >
                      <Search className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </form>
          )}
        </nav>
      ) : (
        // Mobile Layout
        <div>
          {/* centered fixed compact search */}
          {/* Replace the mobile centered fixed compact search block with this */}
          <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full px-2 sm:px-4">
            <form
              onSubmit={handlerUser}
              className="flex items-center justify-center w-full"
            >
              <div className="flex items-center border rounded-full py-2 px-3 sm:px-4 shadow-md bg-white w-full sm:w-3/4 md:w-1/2 lg:w-1/3">
                <svg
                  className="h-5 w-5 sm:h-4 sm:w-4 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>

                <input
                  type="text"
                  name="search"
                  placeholder="Search..."
                  className="ml-2 w-full outline-none text-sm sm:text-base"
                  value={searchPlace}
                  onChange={handleOnChange}
                />
              </div>

              <button
                className="ml-2 bg-blue-600 text-white px-4 py-2 rounded-full shadow-md hover:bg-blue-700 active:scale-95 transition-transform duration-150"
                type="submit"
              >
                Search
              </button>
            </form>
          </div>

          {/* mobile tabs (centered, no large manual margins) */}
          <div className="flex items-center space-x-8 mt-28 mb-6 px-4 justify-center">
            <div className="flex flex-col items-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/69/69524.png"
                alt="home"
                className="h-6"
              />
              <Link to="/">
                <span
                  className={`text-sm font-medium ${
                    isHome
                      ? "border-b-2 border-black"
                      : "border-b-2 border-transparent"
                  }`}
                >
                  Homes
                </span>
              </Link>
            </div>

            <div className="flex flex-col items-center">
              <img
                src="https://i.pinimg.com/736x/cd/5a/81/cd5a81ab916517021f6b09402e0269ad.jpg"
                alt="exp"
                className="h-6"
              />
              <Link to="/edata">
                <span
                  className={`text-sm font-medium ${
                    isExperiences
                      ? "border-b-2 border-black"
                      : "border-b-2 border-transparent"
                  }`}
                >
                  Experiences
                </span>
              </Link>
            </div>

            <div className="flex flex-col items-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/869/869869.png"
                alt="services"
                className="h-6"
              />
              <Link to="/services">
                <span
                  className={`text-sm font-medium ${
                    isServices
                      ? "border-b-2 border-black"
                      : "border-b-2 border-transparent"
                  }`}
                >
                  Services
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Modals / Popups */}
      <AirbnbHostModal
        isOpen={showHostModal}
        onClose={() => setShowHostModal(false)}
      />
      {showCalendar && (
        <CalendarPopup
          onClose={handleClose}
          handledateData={handleCalendarSelect}
        />
      )}
    </div>
  );
}
