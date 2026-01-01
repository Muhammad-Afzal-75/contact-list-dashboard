// src/components/TableRow.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getImageURL } from '../utils/api';

const TableRow = ({ contact, onEdit, onDelete, onSelect, isSelected }) => {
  const navigate = useNavigate();

  const handleRowClick = () => {
    // Navigate to contact detail page
    navigate(`/contact/${contact._id}`);
  };

  const handleEditClick = (e) => {
    e.stopPropagation();
    onEdit(contact);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    onDelete(contact._id);
  };

  const handleCheckboxChange = (e) => {
    e.stopPropagation();
    onSelect(contact._id);
  };

  const imageUrl = getImageURL(contact.profilePicture);

  return (
    <tr className="border-b hover:bg-indigo-50 transition duration-150">
      {/* Checkbox Column */}
      <td className="px-6 py-4 whitespace-nowrap">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={handleCheckboxChange}
          className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
        />
      </td>

      {/* Profile Picture */}
      <td className="px-6 py-4 whitespace-nowrap cursor-pointer" onClick={handleRowClick}>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={contact.name}
            className="w-10 h-10 rounded-full object-cover border-2 border-indigo-200"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-semibold">
            {contact.name.charAt(0).toUpperCase()}
          </div>
        )}
      </td>

      <td
        className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 cursor-pointer"
        onClick={handleRowClick}
      >
        {contact.name}
      </td>

      <td
        className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 truncate max-w-xs cursor-pointer"
        onClick={handleRowClick}
      >
        {contact.email}
      </td>

      <td
        className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 cursor-pointer"
        onClick={handleRowClick}
      >
        {contact.phone}
      </td>

      <td
        className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 cursor-pointer"
        onClick={handleRowClick}
      >
        {contact.company?.name || 'N/A'}
      </td>

      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <button
          onClick={handleEditClick}
          className="text-indigo-600 hover:text-indigo-900 mr-3 p-1 rounded-md hover:bg-indigo-100 transition duration-150"
          title="Edit Contact"
        >
          Edit
        </button>
        <button
          onClick={handleDeleteClick}
          className="text-red-600 hover:text-red-900 p-1 rounded-md hover:bg-red-100 transition duration-150"
          title="Delete Contact"
        >
          Delete
        </button>
      </td>
    </tr>
  );
};

export default TableRow;