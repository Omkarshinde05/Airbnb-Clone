import React from "react";
import {
  X,
  Settings,
  Globe,
  BookOpen,
  HelpCircle,
  PlusSquare,
  Users,
  LogOut,
} from "lucide-react";

const Sidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    { icon: Settings, text: "Account settings", href: "#" },
    { icon: Globe, text: "Languages & currency", href: "#" },
    { icon: BookOpen, text: "Hosting resources", href: "#" },
    { icon: HelpCircle, text: "Get help", href: "#" },
    { icon: PlusSquare, text: "Create a new listing", href: "#" },
    { icon: Users, text: "Refer a host", href: "#" },
    { icon: LogOut, text: "LogOut", href: "#" },
  ];

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/30 backdrop-blur-md z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      ></div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 w-full max-w-sm h-full bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Scrollable container */}
        <div className="flex flex-col h-full overflow-y-auto p-6">
          {/* Header */}
          <div className="flex justify-between items-start mb-10">
            <h2 className="text-4xl font-bold text-gray-900">Menu</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          {/* Promo Card */}
          <div className="bg-gray-50 p-4 rounded-xl mb-8">
            <div className="flex justify-center mb-4">
              <div className="relative w-full h-32">
                <div
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 w-48 h-32 bg-cover bg-center rounded-lg shadow-lg"
                  style={{
                    backgroundImage:
                      "url('https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-m13HostNav/original/68cda8d3-743b-4c86-b710-9155c6800ccf.png')",
                  }}
                ></div>
              </div>
            </div>

            <div className="text-center pt-8">
              <h3 className="text-xl font-semibold mb-2">New to Airbnb?</h3>
              <p className="text-gray-600 text-sm mb-4">
                Discover tips and best practices shared by top-rated hosts.
              </p>
              <button className="bg-gray-900 text-white font-medium py-2 px-4 rounded-lg hover:bg-black transition-colors w-full">
                Get started
              </button>
            </div>
          </div>

          {/* Menu Items */}
          <nav className="space-y-4 mt-6">
            {menuItems.map((item) => (
              <a
                key={item.text}
                href={item.href}
                className="flex items-center space-x-4 p-2 -ml-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-800"
              >
                <item.icon className="w-6 h-6" />
                <span className="text-lg font-medium">{item.text}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
