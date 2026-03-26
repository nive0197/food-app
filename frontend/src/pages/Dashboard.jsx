import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const { token } = useAuth();
  const restaurantSectionRef = useRef(null);

  const scrollToRestaurants = () => {
    restaurantSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    axios.get('http://localhost:8000/restaurants')
      .then(res => setRestaurants(res.data))
      .catch(err => console.error(err));
  }, []);

  // Filter restaurants based on search
  const filteredRestaurants = restaurants.filter(res => 
    res.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section - Only one should exist! */}
      <div className="bg-[#282c3f] py-20 px-4 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
          Delicious Food Delivered Fast
        </h1>
        <p className="text-gray-300 text-lg mb-8 max-w-xl mx-auto">
          Order from your favorite restaurants in Chennai.
        </p>
        
        {/* Search Bar Swiggy Style */}
        <div className="max-w-2xl mx-auto flex shadow-2xl rounded-lg overflow-hidden">
          <input 
            type="text" 
            placeholder="Search for restaurants..." 
            className="flex-1 p-4 text-black outline-none"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button 
            onClick={scrollToRestaurants}
            className="bg-orange-500 hover:bg-orange-600 px-8 font-bold uppercase transition-colors"
          >
            Order Now
          </button>
        </div>
      </div>

      {/* Restaurant List Section */}
      <div ref={restaurantSectionRef} className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-10 border-b pb-4">
            <h2 className="text-2xl font-black text-gray-800">
            {filteredRestaurants.length} Restaurants in Chennai
            </h2>
            <div className="flex gap-4 text-sm text-gray-500 font-medium">
                <span className="cursor-pointer hover:text-orange-500">Relevance</span>
                <span className="cursor-pointer hover:text-orange-500">Rating</span>
                <span className="cursor-pointer hover:text-orange-500">Cost</span>
            </div>
        </div>
        
        {filteredRestaurants.length === 0 ? (
          <div className="text-center py-20 text-gray-400 text-xl">
            No restaurants found matching "{searchTerm}"
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {filteredRestaurants.map((res) => (
              <Link to={`/restaurant/${res.id}`} key={res.id} className="group transition-transform duration-200 hover:scale-95">
                <div className="relative h-44 w-full overflow-hidden rounded-xl shadow-md">
                   <img 
                    src={res.image_url || "https://via.placeholder.com/400x300"} 
                    alt={res.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Badge */}
                  <div className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded">
                    FREE DELIVERY
                  </div>
                </div>
                
                <div className="mt-4 px-1">
                  <h3 className="text-lg font-bold text-gray-800 truncate capitalize">{res.name}</h3>
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-600 mt-1">
                    <span className="flex items-center bg-green-600 text-white px-1.5 py-0.5 rounded">
                      ★ 4.3
                    </span>
                    <span>•</span>
                    <span>35 MINS</span>
                    <span>•</span>
                    <span>₹200 FOR TWO</span>
                  </div>
                  <p className="text-gray-400 text-xs mt-2 line-clamp-1">
                    {res.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;