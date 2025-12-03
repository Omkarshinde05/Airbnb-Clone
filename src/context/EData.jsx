import React, { createContext } from 'react'

const experiences = [
  {
    "title": "Authentic Roman meal",
    "price_per_guest": "₹6,702",
    "rating": 4.97,
    "image": "https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
  },
  {
    "title": "Hyperlocal, foraged fare by Clair",
    "price_per_guest": "₹8,782",
    "minimum_to_book": "₹16,854",
    "rating": 5.0,
    "image": "https://a0.muscache.com/im/pictures/Mt/MtTemplate-5982667/original/ccf6d547-5504-4188-9bf7-6e61169b8ce6.jpeg?im_w=480"
  },
  {
    "title": "Behind the flame and fusion flavors by Erick",
    "price_per_guest": "₹5,814",
    "minimum_to_book": "₹10,174",
    "rating": 5.0,
    "image": "https://images.unsplash.com/photo-1556911220-e15b29be8c8f"
  },
  {
    "title": "Vibrant Cali-Mediterranean menus by Liza",
    "price_per_guest": "₹15,080",
    "minimum_to_book": "₹70,965",
    "rating": 5.0,
    "image": "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
  },
  {
    "title": "Catalan cuisine by Cristina",
    "price_per_guest": "₹4,124",
    "rating": 5.0,
    "image": "https://a0.muscache.com/im/pictures/Mt/MtTemplate-6074083/original/3c9d07cf-cddf-489e-a850-ebe3ada9cf45.jpeg?im_w=480"
  },
  {
    "title": "International gourmet fusion by Brian",
    "price_per_guest": "₹7,984",
    "rating": null,
    "image": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
  },
  {
    "title": "Stunning charcuterie boards by Ilonka",
    "price_per_guest": "₹7,008",
    "rating": null,
    "image": "https://images.unsplash.com/photo-1601315379730-5c38ede9b04b"
  },
  {
    "title": "Personal Training w/ Dayton",
    "location": "Miami, United States",
    "price_per_guest": "₹888",
    "rating": 4.71,
    "image": "https://images.unsplash.com/photo-1599058917212-d750089bc07e"
  },
  {
    "title": "Personal Training & Group Fitness",
    "location": "Westmount, Canada",
    "price_per_guest": "₹7,591",
    "rating": 5.0,
    "image": "https://images.unsplash.com/photo-1579758629938-03607ccdbaba"
  },
  {
    "title": "Yoga and embodiment by Julia",
    "price_per_guest": "₹2,218",
    "rating": 5.0,
    "image": "https://images.unsplash.com/photo-1554311885-1e0d4522c45f"
  },
  {
    "title": "Restorative fitness by Taylor",
    "location": "Los Angeles, United States",
    "price_per_guest": "₹6,032",
    "rating": 5.0,
    "image": "https://images.unsplash.com/photo-1554284126-aa88f22d8b74"
  },
  {
    "title": "High-energy workouts by Vicky",
    "location": "Redondo Beach, United States",
    "price_per_guest": "₹14,193",
    "rating": 5.0,
    "image": "https://images.unsplash.com/photo-1558611848-73f7eb4001a1"
  },
  {
    "title": "Total body training by Peter",
    "location": "Pasadena, United States",
    "price_per_guest": "₹4,436",
    "rating": 5.0,
    "image": "https://images.unsplash.com/photo-1556740738-b6a63e27c4df"
  },
  {
    "title": "Sun-sweat by Nishant",
    "location": "San Diego, United States",
    "price_per_guest": "₹8,871",
    "rating": null,
    "image": "https://images.unsplash.com/photo-1558611848-6d2c7e8ab0ae"
  }
]

export const Myecontext = createContext()

function EDataprovider({ children }) {
  return (
    <Myecontext.Provider value={experiences}>
      {children}
    </Myecontext.Provider>
  )
}

export default EDataprovider
