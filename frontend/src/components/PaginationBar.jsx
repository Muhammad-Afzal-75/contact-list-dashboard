// src/components/PaginationBar.jsx
import React from 'react';

const PaginationBar = ({ currentPage, totalPages, totalCount, goToNextPage, goToPrevPage }) => {
  return (
    <div className="flex justify-between items-center mt-6 p-4 bg-white rounded-xl shadow-lg border border-gray-100">
      <button
        onClick={goToPrevPage}
        disabled={currentPage === 1}
        className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition duration-150 ${
          currentPage === 1 ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700'
        }`}
      >
        &larr; Previous
      </button>
      <span className="text-sm font-semibold text-gray-700">
        Page **{currentPage}** of **{totalPages}**
        {' '} ({totalCount} Records)
      </span>
      <button
        onClick={goToNextPage}
        disabled={currentPage === totalPages || totalPages === 0}
        className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition duration-150 ${
          currentPage === totalPages || totalPages === 0 ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700'
        }`}
      >
        Next &rarr;
      </button>
    </div>
  );
};

export default PaginationBar;