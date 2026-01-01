// src/components/SearchBar.jsx
import React from 'react';
import Input from './Input';

const SearchBar = ({ searchTerm, onSearchChange, onAddClick }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mb-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100">
      <div className="w-full sm:w-1/3 mb-4 sm:mb-0">
        <Input
          id="search"
          placeholder="Search by Name, Email, Phone, Company..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)} 
        />
      </div>
      <button
        onClick={onAddClick}
        className="w-full sm:w-auto px-6 py-2 text-base font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-150 shadow-md"
      >
        ➕ Add Contact
      </button>
    </div>
  );
};

export default SearchBar;