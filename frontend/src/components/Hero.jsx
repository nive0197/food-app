import React from 'react';

const Hero = () => {
  return (
    <section className="bg-gray-100 py-20">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">Delicious Food Delivered Fast</h2>
        <p className="text-xl mb-8">Order from your favorite restaurants and get it delivered to your door.</p>
        <button className="bg-blue-600 text-white px-8 py-3 rounded">Order Now</button>
      </div>
    </section>
  );
};

export default Hero;