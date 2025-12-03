import React, { useEffect, useState } from "react";

const AirbnbListings = ({place}) => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [location,setLocation]=useState();

  const fetchListings = async () => {
    try {
      const response = await fetch(
        `https://api.hasdata.com/scrape/airbnb/listing?location=${place}&checkIn=2026-01-01&checkOut=2026-01-05`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": "a8c23195-f920-4db9-b877-e0fd13116a0d",
          },
        }
      );

      const data = await response.json();
      console.log("API Response:", data);

      if (data.properties && Array.isArray(data.properties)) {
        setListings(data.properties);
      } else {
        console.error("No valid property data found:", data);
      }
    } catch (error) {
      console.error("Error fetching listings:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        🏠 Airbnb Listings - New York
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {listings.map((item, index) => {
          // 🔍 Try all possible image fields
          const image =
            item.image ||
            item.thumbnail ||
            item.coverPhoto ||
            item.pictureUrl ||
            item.pictures?.[0]?.url ||
            item.images?.[0] ||
            item.photos?.[0] ||
            "https://placehold.co/200x200?text=No+Image";

          const name = item.name || item.title || "Untitled Property";
          const location = item.location || item.address || "";

          // ✅ Handle price object
          let price = "N/A";
          if (typeof item.price === "string") {
            price = item.price;
          } else if (typeof item.price === "object" && item.price.originalPrice) {
            price = `${item.price.originalPrice} ${
              item.price.qualifier ? item.price.qualifier : `${place}`
            }`;
          }

          const url = item.url || item.listingUrl || "";

          return (
            <div
              key={item.id || index}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg p-3 transition-all duration-200"
            >
              <img 
                src={image}
                alt={name}
                className="w-[200px] h-[200px] object-cover rounded-xl mx-auto"
                onError={(e) => {
                  e.target.src = "https://placehold.co/200x200?text=No+Image";
                }}
              />
              <div className="mt-3 text-center">
                <h2 className="font-semibold text-lg truncate">{name}</h2>
                <p className="text-gray-600 text-sm">{location}</p>
                <p className="text-red-500 font-bold mt-1">{price}</p>
                {url !== "#" && (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 text-sm underline"
                  >
                    View Listing
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AirbnbListings;
