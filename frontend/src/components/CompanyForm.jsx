// src/components/CompanyForm.jsx
import React, { useState } from 'react';
import Input from './Input';

const CompanyForm = ({ initialData = {}, onSubmit, onClose, isEditing }) => {
    const [formData, setFormData] = useState({
        name: '',
        industry: '',
        website: '',
        address: '',
        phone: '',
        ...initialData
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input
                label="Company Name"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
            />

            <Input
                label="Industry"
                id="industry"
                name="industry"
                value={formData.industry}
                onChange={handleChange}
            />

            <Input
                label="Website"
                id="website"
                name="website"
                type="url"
                placeholder="https://example.com"
                value={formData.website}
                onChange={handleChange}
            />

            <Input
                label="Address"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
            />

            <Input
                label="Phone"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
            />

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
                    {isEditing ? 'Update Company' : 'Add Company'}
                </button>
            </div>
        </form>
    );
};

export default CompanyForm;
