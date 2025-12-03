import React, { useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";

const AirbnbHostModal = ({ isOpen, onClose }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const options = [
    { id: "home", label: "Home", emoji: "🏡" },
    { id: "experience", label: "Experience", emoji: "🎈" },
    { id: "service", label: "Service", emoji: "🛎️" },
  ];

  const handleSelect = (id) => setSelectedOption(id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-md px-3 sm:px-6">
      <div className="relative w-full max-w-4xl rounded-2xl bg-white shadow-2xl transition-all duration-300">
        {/* Header */}
        <div className="flex items-center justify-center px-5 py-4 sm:py-6">
          <h2 className="text-lg font-semibold text-gray-900 sm:text-2xl text-center">
            What would you like to host?
          </h2>
          <button
            onClick={onClose}
            className="absolute left-4 top-4 rounded-full p-2 text-gray-500 transition-all hover:bg-gray-100 hover:text-gray-700"
          >
            <XMarkIcon className="h-6 w-6 sm:h-7 sm:w-7" />
          </button>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-3 sm:gap-8 sm:p-10">
          {options.map((option) => (
            <div
              key={option.id}
              onClick={() => handleSelect(option.id)}
              className={`flex flex-col items-center justify-center cursor-pointer rounded-xl border-2 p-6 text-center transition-all sm:p-8 ${
                selectedOption === option.id
                  ? "border-black bg-gray-50 shadow-lg"
                  : "border-gray-200 hover:border-gray-400"
              }`}
            >
              <div className="mb-4 flex h-24 w-full items-center justify-center sm:h-32">
                <span
                  className="text-6xl sm:text-7xl"
                  role="img"
                  aria-label={option.label}
                >
                  {option.emoji}
                </span>
              </div>
              <p className="text-base sm:text-lg font-medium text-gray-800">
                {option.label}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row justify-end p-4 sm:p-6 gap-3 sm:gap-4">
          <button
            disabled={!selectedOption}
            onClick={() => navigate("/setup")}
            className={`w-full sm:w-auto rounded-lg px-6 py-3 text-base sm:text-lg font-medium transition-all ${
              selectedOption
                ? "bg-red-500 text-white hover:bg-red-600"
                : "cursor-not-allowed bg-gray-200 text-gray-500"
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default AirbnbHostModal;
