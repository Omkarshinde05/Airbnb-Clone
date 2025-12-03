import React, { useContext, useRef } from "react";
import { DataContext } from "../context/Datacontext";
import { Link } from "react-router-dom";

function Card3() {
  const { card3 } = useContext(DataContext);
  return (
    <div>
      <div className="flex flex-wrap gap-4 p-4 mt-[50px] justify-evenly">
        {card3 && card3.map((card, idx) => <Card key={idx} card={card} />)}
      </div>
    </div>
  );
}
function Card({ card }) {
  const carouselRef = useRef();

  const scroll = (direction) => {
    if (carouselRef.current) {
      const width = carouselRef.current.clientWidth;
      carouselRef.current.scrollBy({
        left: direction * width,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="w-[250px] sm:w-[290px] h-[380px] bg-white rounded-2xl shadow-md overflow-hidden flex flex-col mt-4 ">
      {/* Image Carousel */}

      <div className="relative w-full h-[250px]">
        <div
          ref={carouselRef}
          className="w-full h-full overflow-x-scroll flex snap-x snap-mandatory scroll-smooth scrollbar-hide"
        >
          {card.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${card.type} image ${idx + 1}`}
              className="min-w-full h-full object-cover snap-center"
            />
          ))}
        </div>

        {/* Left/Right arrows */}
        <button
          onClick={() => scroll(-1)}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 rounded-full p-1 shadow hover:bg-white"
        >
          &#8249;
        </button>
        <button
          onClick={() => scroll(1)}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 rounded-full p-1 shadow hover:bg-white"
        >
          &#8250;
        </button>
      </div>

      {/* Card Info */}
      {/* Card Info */}
      <Link to={`/property/${card.id}`}>
        <div className="flex flex-col p-4 gap-1">
          <h3 className="text-base font-semibold text-gray-800">{card.type}</h3>
          <p className="text-gray-500 text-sm">{card.location}</p>
          <p className="text-red-500 font-bold">{card.price}</p>
          <p className="text-gray-700 text-sm">⭐ {card.rating}</p>
        </div>
      </Link>
    </div>
  );
}

export default Card3;
