// src/components/ContactForm.jsx
import React, { useState, useEffect } from 'react';
import { companyAPI } from '../utils/api';
import CompanySelect from './CompanySelect';
import Input from './Input';

const ContactForm = ({ initialData = {}, onSubmit, onClose, isEditing }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    ...initialData
  });

  const [companies, setCompanies] = useState([]);
  const [loadingCompanies, setLoadingCompanies] = useState(false);
  const [profilePicture, setProfilePicture] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // Fetch companies on mount
  useEffect(() => {
    fetchCompanies();
  }, []);

  // Set image preview for existing contact
  useEffect(() => {
    if (isEditing && initialData.profilePicture) {
      setImagePreview(`http://localhost:5000/uploads/${initialData.profilePicture}`);
    }
  }, [isEditing, initialData]);

  const fetchCompanies = async () => {
    try {
      setLoadingCompanies(true);
      const response = await companyAPI.getAll();
      setCompanies(response.data || []);
    } catch (error) {
      console.error('Error fetching companies:', error);
    } finally {
      setLoadingCompanies(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCompanyChange = (companyId) => {
    setFormData(prev => ({ ...prev, company: companyId }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePicture(file);
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const submitData = {
      ...formData,
      profilePicture: profilePicture
    };
    onSubmit(submitData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Name"
        id="name"
        name="name"
        required
        value={formData.name}
        onChange={handleChange}
      />

      <Input
        label="Email"
        id="email"
        name="email"
        type="email"
        required
        value={formData.email}
        onChange={handleChange}
      />

      <Input
        label="Phone"
        id="phone"
        name="phone"
        required
        value={formData.phone}
        onChange={handleChange}
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Company <span className="text-red-500">*</span>
        </label>
        <CompanySelect
          value={formData.company}
          onChange={handleCompanyChange}
          companies={companies}
          isLoading={loadingCompanies}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Profile Picture
        </label>
        <input
          type="file"
          accept="image/jpeg,image/jpg,image/png"
          onChange={handleFileChange}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 transition"
        />
        {imagePreview && (
          <div className="mt-3">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-24 h-24 object-cover rounded-full border-2 border-indigo-200"
            />
          </div>
        )}
      </div>

      <div className="flex justify-end pt-4 border-t border-gray-200 mt-6">
        <button
          type="button"
          onClick={onClose}
          className="mr-2 px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 transition duration-150"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-5 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-lg hover:bg-indigo-700 transition duration-150"
        >
          {isEditing ? 'Update Contact' : 'Add Contact'}
        </button>
      </div>
    </form>
  );
};

export default ContactForm;