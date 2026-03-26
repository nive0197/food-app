import React from 'react';

const RestaurantCard = ({ restaurant }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <img src={restaurant.image_url} alt={restaurant.name} className="w-full h-48 object-cover rounded" />
      <h3 className="text-xl font-bold mt-2">{restaurant.name}</h3>
      <p className="text-gray-600">{restaurant.description}</p>
      <div className="flex justify-between items-center mt-2">
        <span className="text-yellow-500">⭐ 4.5</span>
        <span className="text-gray-500">30-45 min</span>
      </div>
    </div>
  );
};

export default RestaurantCard;