import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function BecomeHostSetup() {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    description: "",
    price: "",
    guests: "",
    image: null,
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Convert image to Base64 for saving
    if (formData.image) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageBase64 = reader.result;

        const newProperty = { ...formData, image: imageBase64 };
        const existing = JSON.parse(localStorage.getItem("myListings")) || [];
        localStorage.setItem("myListings", JSON.stringify([...existing, newProperty]));

        alert("Property listed successfully!");
        navigate("/mylist");
      };
      reader.readAsDataURL(formData.image);
    } else {
      const existing = JSON.parse(localStorage.getItem("myListings")) || [];
      localStorage.setItem("myListings", JSON.stringify([...existing, formData]));

      alert("Property listed successfully!");
      navigate("/mylist");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 py-10">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          🏡 Become a Host
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            placeholder="Property Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            rows="4"
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price per Night ($)"
            value={formData.price}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />

          <input
            type="number"
            name="guests"
            placeholder="Number of Guests"
            value={formData.guests}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />

          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-rose-500 text-white py-3 rounded-lg hover:bg-rose-600 transition duration-200"
          >
            List Property
          </button>
        </form>
      </div>
    </div>
  );
}
