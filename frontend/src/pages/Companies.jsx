// src/pages/Companies.jsx
import React, { useState } from 'react';
import { useCompanies } from '../hooks/useCompanies';
import Modal from '../components/Modal';
import CompanyForm from '../components/CompanyForm';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import { Toaster } from 'react-hot-toast';

const CompaniesPage = () => {
    const {
        companies,
        loading,
        searchTerm,
        addCompany,
        updateCompany,
        deleteCompany,
        handleSearchChange
    } = useCompanies();

    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [editingCompany, setEditingCompany] = useState(null);
    const [companyToDeleteId, setCompanyToDeleteId] = useState(null);

    // Form Handlers
    const handleAddClick = () => {
        setEditingCompany(null);
        setIsFormModalOpen(true);
    };

    const handleEdit = (company) => {
        setEditingCompany(company);
        setIsFormModalOpen(true);
    };

    const handleFormSubmit = async (data) => {
        try {
            if (editingCompany) {
                await updateCompany(editingCompany._id, data);
            } else {
                await addCompany(data);
            }
            setIsFormModalOpen(false);
            setEditingCompany(null);
        } catch (error) {
            // Error already handled in hook with toast
        }
    };

    // Delete Handlers
    const handleDelete = (id) => {
        setCompanyToDeleteId(id);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        await deleteCompany(companyToDeleteId);
        setIsDeleteModalOpen(false);
        setCompanyToDeleteId(null);
    };

    return (
        <>
            <Toaster position="top-right" />

            <div className="mb-6">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">🏢 Companies</h1>
                <p className="text-gray-600">Manage your company directory</p>
            </div>

            {/* Search Bar */}
            <SearchBar
                searchTerm={searchTerm}
                onSearchChange={handleSearchChange}
                onAddClick={handleAddClick}
            />

            {/* Loading State */}
            {loading && <LoadingSpinner fullScreen />}

            {/* Companies Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {companies.length > 0 ? (
                    companies.map(company => (
                        <div
                            key={company._id}
                            className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-200"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">{company.name}</h3>
                                    {company.industry && (
                                        <span className="inline-block px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full">
                                            {company.industry}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2 mb-4">
                                {company.website && (
                                    <div className="flex items-center text-sm text-gray-600">
                                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                        </svg>
                                        <a href={company.website} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 truncate">
                                            {company.website}
                                        </a>
                                    </div>
                                )}

                                {company.phone && (
                                    <div className="flex items-center text-sm text-gray-600">
                                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                        {company.phone}
                                    </div>
                                )}

                                {company.address && (
                                    <div className="flex items-start text-sm text-gray-600">
                                        <svg className="w-4 h-4 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <span className="flex-1">{company.address}</span>
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-end space-x-2 pt-4 border-t border-gray-200">
                                <button
                                    onClick={() => handleEdit(company)}
                                    className="px-4 py-2 text-sm font-medium text-indigo-600 hover:text-indigo-900 hover:bg-indigo-50 rounded-md transition"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(company._id)}
                                    className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-900 hover:bg-red-50 rounded-md transition"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full text-center py-12">
                        <div className="text-gray-400 mb-4">
                            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                        </div>
                        <p className="text-lg text-gray-500">
                            {searchTerm ? `No companies found for "${searchTerm}"` : 'No companies available.'}
                        </p>
                    </div>
                )}
            </div>

            {/* Add/Edit Company Modal */}
            <Modal
                isOpen={isFormModalOpen}
                onClose={() => setIsFormModalOpen(false)}
                title={editingCompany ? 'Update Company Details' : 'Add New Company'}
            >
                <CompanyForm
                    initialData={editingCompany || {}}
                    onSubmit={handleFormSubmit}
                    onClose={() => setIsFormModalOpen(false)}
                    isEditing={!!editingCompany}
                />
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Confirm Deletion"
            >
                <p className="text-lg text-gray-700 mb-6">Are you sure you want to delete this company permanently?</p>
                <div className="flex justify-end space-x-3">
                    <button onClick={() => setIsDeleteModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition">
                        Cancel
                    </button>
                    <button onClick={confirmDelete} className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition shadow-md">
                        Yes, Delete
                    </button>
                </div>
            </Modal>
        </>
    );
};

export default CompaniesPage;
