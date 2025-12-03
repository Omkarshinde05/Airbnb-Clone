import React, { useContext } from "react";
import { Myecontext } from "../src/context/EData";
import AirbnbNavbar from "./Navbar";

function EPage() {
  const experiences = useContext(Myecontext);

  return (
    <div className="p-6">
      <AirbnbNavbar />

      {/* GRID WRAPPER */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-[180px]">

        {experiences?.map((data, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-xl shadow hover:shadow-lg transition p-4"
          >
            {/* TITLE */}
            <h3 className="text-lg font-semibold mb-1">{data.title}</h3>

            {/* LOCATION */}
            {data.location && (
              <p className="text-sm text-gray-500 mb-2">
                {data.location}
              </p>
            )}

            {/* IMAGE */}
            {data.image && (
              <img
                src={data.image}
                alt={data.title}
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
            )}

            {/* PRICE */}
            <p className="text-sm mb-1">
              <span className="font-semibold">Price:</span>{" "}
              {data.price_per_guest ?? "—"}
            </p>

            {/* RATING */}
            <p className="text-sm">
              <span className="font-semibold">Rating:</span>{" "}
              {data.rating ?? "—"}
            </p>
          </div>
        ))}

      </div>
    </div>
  );
}

export default EPage;
