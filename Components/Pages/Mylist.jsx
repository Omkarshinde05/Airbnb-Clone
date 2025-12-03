import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MyListings() {
  const [properties, setProperties] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedListings = JSON.parse(localStorage.getItem("myListings")) || [];
    setProperties(savedListings);
  }, []);

  const handleClearAll = () => {
    localStorage.removeItem("myListings");
    setProperties([]);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6 px-4">
          <h2 className="text-2xl font-bold text-gray-800">🏠 My Listed Properties</h2>
          <button
            onClick={() => navigate("/setup")}
            className="bg-rose-500 text-white px-4 py-2 rounded-lg hover:bg-rose-600 transition"
          >
            + Add New
          </button>
        </div>

        {properties.length === 0 ? (
          <div className="text-center text-gray-600 mt-20">
            <p>No listings found. Add a property!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 px-4">
            {properties.map((p, index) => (
              <div key={index} className="bg-white shadow-md rounded-xl p-4">
                {p.image && (
                  <img
                    src={p.image}
                    alt={p.title}
                    className="rounded-lg w-full h-56 object-cover mb-3"
                  />
                )}
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-gray-600">{p.location}</p>
                <p className="text-sm text-gray-500 mt-2">{p.description}</p>
                <div className="flex justify-between mt-3">
                  <span className="font-semibold">${p.price}/night</span>
                  <span>{p.guests} guests</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {properties.length > 0 && (
          <div className="text-center mt-8">
            <button
              onClick={handleClearAll}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
            >
              Clear All Listings
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
