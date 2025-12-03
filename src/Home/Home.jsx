import React, { useContext, useRef, useState } from "react";
import Card from "../card/Card";
import Card1 from "../card/Card1";
import Card3 from "../card/Card3";
import AirbnbNavbar from "../../Components/Navbar";
import { DataContext } from "../context/Datacontext";

function Home() {
  const { cards } = useContext(DataContext);
  const [place, setPlace] = useState();
  const carouselRefs = useRef({});
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkin, setCheckin] = useState(new Date());
  const [checkout, setCheckout] = useState(new Date());
  const handledateData = (startDate, endDate) => {
    setCheckin(startDate);
    setCheckout(endDate);
  };
  // const formattedCheckin = checkin.toISOString().split("T")[0];
  // const formattedCheckout = checkout.toISOString().split("T")[0];

  const fetchPlace = async (data) => {
    const { place: searchplace, startDate, endDate } = data;

    setPlace(searchplace);
    setCheckin(startDate);
    setCheckout(endDate);

    const formatDate = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    const formattedCheckin = formatDate(new Date(startDate));
    const formattedCheckout = formatDate(new Date(endDate));

    try {
      const response = await fetch(
        `https://api.hasdata.com/scrape/airbnb/listing?location=${searchplace}&checkIn=${formattedCheckin}&checkOut=${formattedCheckout}`,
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
  console.log(checkin, checkout);

  return (
    <div className="w-full overflow-x-hidden">
      <AirbnbNavbar onSearch={fetchPlace} handledateData={handledateData} />

      {listings.length > 0 ? (
        <div className="p-6 mt-[170px]">
          <h1 className="text-3xl font-bold mb-6 text-center">
            🏠 Airbnb Listings {place ? `- ${place}` : ""}
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {listings.map((item, index) => {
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

              let price = "N/A";
              if (typeof item.price === "string") {
                price = item.price;
              } else if (
                typeof item.price === "object" &&
                item.price.originalPrice
              ) {
                price = `${item.price.originalPrice} ${
                  item.price.qualifier ? item.price.qualifier : "#"
                }`;
              }

              const url = item.url || item.listingUrl || "#";

              return (
                <div
                  key={item.id || index}
                  className="bg-white rounded-2xl shadow-md hover:shadow-lg p-3 transition-all duration-200"
                >
                  <img
                    src={image}
                    alt={name}
                    className="w-[200px] h-[200px] object-cover rounded-xl mx-auto"
                    onError={(e) =>
                      (e.target.src =
                        "https://placehold.co/200x200?text=No+Image")
                    }
                  />
                  <div className="mt-3 text-center">
                    <h2 className="font-semibold text-lg truncate">{name}</h2>
                    <p className="text-gray-600 text-sm">{place}</p>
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
      ) : (
        <>
          <Card />
          <h1 className="text-gray-800 text-2xl sm:text-3xl text-center font-semibold mt-6">
            Available next month in Varanasi
          </h1>
          <Card1 />
          <h1 className="text-gray-800 text-2xl sm:text-3xl text-center font-semibold mt-6">
            Available next month in Goa
          </h1>
          <Card3 />
        </>
      )}
    </div>
  );
}

export default Home;
