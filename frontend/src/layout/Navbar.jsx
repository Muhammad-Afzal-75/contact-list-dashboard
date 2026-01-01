// src/components/Layout/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-lg sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/contacts" className="flex-shrink-0 flex items-center text-2xl font-extrabold text-indigo-700">
            💼 MY DASHBOARD
          </Link>
          <div className="flex items-center space-x-6">
            <Link to="/contacts" className="text-gray-700 font-medium hover:text-indigo-600 transition duration-150 border-b-2 border-transparent hover:border-indigo-600 pb-1">
              📞 Contacts
            </Link>
            <Link to="/companies" className="text-gray-700 font-medium hover:text-indigo-600 transition duration-150 border-b-2 border-transparent hover:border-indigo-600 pb-1">
              🏢 Companies
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;