import React, { useContext, useState } from "react";
import { Heart, Share2, Star } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar1 from "../Navbar1";
import { DataContext } from "../../src/context/Datacontext";

const PropertyPage = () => {
  const { id } = useParams();
  const { cards } = useContext(DataContext);
  const [heart, setHeart] = useState();
  const Navigate = useNavigate();
  const Back = () => {
    Navigate("/");
  };
  if (!cards || cards.length === 0)
    return <div className="p-6">Loading...</div>;

  // find the selected property
  const cardss = cards.find((p) => p.id === Number(id));

  if (!cardss) return <div className="p-6">Property not found.</div>;

  return (
    <div>
      <Navbar1 />
      <div className="min-h-screen bg-white text-gray-900 mt-[100px]">
        <button
          type="button"
          className="bg-white text-center w-48 rounded-2xl h-14 relative text-black text-xl font-semibold border-4 border-white group"
          onClick={() => Navigate(-1)}
         >
          <div className="bg-green-400 rounded-xl h-12 w-1/4 grid place-items-center absolute left-0 top-0 group-hover:w-full z-10 duration-500">
            <svg
              width="25px"
              height="25px"
              viewBox="0 0 1024 1024"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="#000000"
                d="M224 480h640a32 32 0 1 1 0 64H224a32 32 0 0 1 0-64z"
              ></path>
              <path
                fill="#000000"
                d="m237.248 512 265.408 265.344a32 32 0 0 1-45.312 45.312l-288-288a32 32 0 0 1 0-45.312l288-288a32 32 0 1 1 45.312 45.312L237.248 512z"
              ></path>
            </svg>
          </div>
          <p className="translate-x-4">Go Back</p>
        </button>

        <div className="max-w-6xl mx-auto px-4 py-6">
          {/* Header Section */}
          <div className="flex justify-between items-start flex-wrap gap-2">
            <h1 className="text-2xl md:text-3xl font-semibold leading-tight">
              {cardss.title}
            </h1>
            <div className="flex gap-4 text-gray-600">
              <button className="flex items-center gap-1 hover:text-gray-900">
                <Share2 className="w-5 h-5" />
                <span>Share</span>
              </button>
              <button
                onClick={() => setHeart(!heart)} // toggle state
                className="flex items-center gap-1 hover:text-gray-900"
              >
                <Heart
                  className={`w-5 h-5 transition-colors duration-300 ${
                    heart ? "text-red-500 fill-red-500" : "text-gray-600"
                  }`}
                />
                <span>{heart ? "Saved" : "Save"}</span>
              </button>
            </div>
          </div>

          {/* Image Grid */}
          <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-2 rounded-xl overflow-hidden">
            <img
              src={cardss.images[0]}
              alt="Main"
              className="col-span-2 md:col-span-2 row-span-2 h-[400px] w-full object-cover rounded-lg"
            />
            {cardss.images.slice(1, 5).map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Image ${index}`}
                className="h-[195px] w-full object-cover rounded-lg"
              />
            ))}
          </div>

          {/* Property Info */}
          <div className="mt-6 border-b border-gray-200 pb-4">
            <h2 className="mt-3 text-lg font-semibold">
              Entire place in {cardss.location}
            </h2>
            <div>{cardss.A}</div>
            <div className="flex items-center text-sm text-gray-700 gap-2">
              <Star className="w-4 h-4 text-red-500" />
              <span className="font-medium">{cardss.rating}</span>
              <span>·</span>
              <span>{cardss.location}</span>
            </div>
          </div>

          {/* Booking Card */}
          <div className="mt-6 flex justify-end">
            <div className="border border-gray-300 rounded-xl shadow-md p-5 w-full sm:w-[350px]">
              <h3 className="text-lg font-semibold mb-3">{cardss.price}</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <label className="font-medium block">Check-in</label>
                  <div className="border rounded-lg py-2 px-3 text-gray-500">
                    Add date
                  </div>
                </div>
                <div>
                  <label className="font-medium block">Checkout</label>
                  <div className="border rounded-lg py-2 px-3 text-gray-500">
                    Add date
                  </div>
                </div>
              </div>

              <button className="w-full mt-3 cursor-pointer bg-gradient-to-b from-indigo-500 to-indigo-600 shadow-[0px_4px_32px_0_rgba(99,102,241,.70)] px-6 py-3 rounded-xl border border-slate-500 text-white font-medium group relative overflow-hidden h-12 flex items-center justify-center">
                <div className="relative h-full flex flex-col items-center justify-center overflow-hidden">
                  <p className="group-hover:-translate-y-7 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)]">
                    availability
                  </p>
                  <p className="absolute top-7 left-1/2 -translate-x-1/2 group-hover:top-0 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)]">
                    Check
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyPage;
