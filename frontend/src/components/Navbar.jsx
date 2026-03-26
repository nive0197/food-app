import React from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-blue-600 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-white text-xl font-bold">QuickBites</h1>
        <div className="flex items-center">
          <input
            type="text"
            placeholder="Search restaurants..."
            className="px-4 py-2 rounded-l"
          />
          <button className="bg-blue-800 text-white px-4 py-2 rounded-r">Search</button>
        </div>
        {user ? (
          <button onClick={logout} className="text-white">Logout</button>
        ) : (
          <div>
            <a href="/login" className="text-white mr-4">Login</a>
            <a href="/register" className="text-white">Register</a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;