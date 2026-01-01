// src/pages/Contacts.jsx
import React, { useState, useEffect } from 'react';
import { useContacts } from '../hooks/useContacts';
import { companyAPI } from '../utils/api';
import { exportToCSV } from '../utils/exportUtils';
import Modal from '../components/Modal';
import TableRow from '../components/TableRow';
import ContactForm from '../components/ContactForm';
import SearchBar from '../components/SearchBar';
import PaginationBar from '../components/PaginationBar';
import LoadingSpinner from '../components/LoadingSpinner';
import CompanySelect from '../components/CompanySelect';
import { Toaster } from 'react-hot-toast';

const ContactsPage = () => {
  const {
    contacts,
    loading,
    currentPage,
    totalPages,
    totalCount,
    selectedCompany,
    selectedContacts,
    isAllSelected,
    addContact,
    updateContact,
    deleteContact,
    bulkDeleteContacts,
    goToNextPage,
    goToPrevPage,
    handleCompanyFilter,
    toggleContactSelection,
    toggleSelectAll
  } = useContacts();

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [contactToDeleteId, setContactToDeleteId] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [loadingCompanies, setLoadingCompanies] = useState(false);

  // Fetch companies for filter
  useEffect(() => {
    fetchCompanies();
  }, []);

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

  // Form Handlers
  const handleAddClick = () => {
    setEditingContact(null);
    setIsFormModalOpen(true);
  };

  const handleEdit = (contact) => {
    setEditingContact({
      ...contact,
      company: contact.company?._id || contact.company
    });
    setIsFormModalOpen(true);
  };

  const handleFormSubmit = async (data) => {
    try {
      if (editingContact) {
        await updateContact(editingContact._id, data);
      } else {
        await addContact(data);
      }
      setIsFormModalOpen(false);
      setEditingContact(null);
    } catch (error) {
      // Error already handled in hook with toast
    }
  };

  // Delete Handlers
  const handleDelete = (id) => {
    setContactToDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    await deleteContact(contactToDeleteId);
    setIsDeleteModalOpen(false);
    setContactToDeleteId(null);
  };

  // Bulk Delete Handler
  const handleBulkDeleteClick = () => {
    if (selectedContacts.length === 0) return;
    setIsBulkDeleteModalOpen(true);
  };

  const confirmBulkDelete = async () => {
    await bulkDeleteContacts();
    setIsBulkDeleteModalOpen(false);
  };

  // Export Handler
  const handleExport = () => {
    exportToCSV(contacts);
  };

  return (
    <>
      <Toaster position="top-right" />

      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">📞 Contact List</h1>
        <p className="text-gray-600">Manage your contacts with ease</p>
      </div>

      {/* Search and Actions Bar */}
      <div className="mb-6 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="flex-1 max-w-md">
          <SearchBar
            searchTerm=""
            onSearchChange={() => { }}
            onAddClick={handleAddClick}
          />
        </div>

        <div className="flex gap-3 flex-wrap">
          {/* Company Filter */}
          <div className="w-64">
            <CompanySelect
              value={selectedCompany}
              onChange={handleCompanyFilter}
              companies={companies}
              isLoading={loadingCompanies}
              placeholder="Filter by Company"
            />
          </div>

          {/* Bulk Delete Button */}
          {selectedContacts.length > 0 && (
            <button
              onClick={handleBulkDeleteClick}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition shadow-md flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete ({selectedContacts.length})
            </button>
          )}

          {/* Export Button */}
          <button
            onClick={handleExport}
            disabled={contacts.length === 0}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition shadow-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export CSV
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading && <LoadingSpinner fullScreen />}

      {/* Contacts Table */}
      <div className="shadow-2xl overflow-hidden border-b border-gray-200 sm:rounded-xl">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th scope="col" className="px-6 py-3 text-left">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                />
              </th>
              {['Picture', 'Name', 'Email', 'Phone', 'Company', 'Actions'].map(header => (
                <th key={header} scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {contacts.length > 0 ? (
              contacts.map(contact => (
                <TableRow
                  key={contact._id}
                  contact={contact}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onSelect={toggleContactSelection}
                  isSelected={selectedContacts.includes(contact._id)}
                />
              ))
            ) : (
              <tr>
                <td colSpan="7" className="px-6 py-8 text-center text-lg text-gray-500 bg-gray-50">
                  {loading ? 'Loading contacts...' : 'No contacts available.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <PaginationBar
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={totalCount}
        goToNextPage={goToNextPage}
        goToPrevPage={goToPrevPage}
      />

      {/* Add/Edit Contact Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={editingContact ? 'Update Contact Details' : 'Add New Contact'}
      >
        <ContactForm
          initialData={editingContact || {}}
          onSubmit={handleFormSubmit}
          onClose={() => setIsFormModalOpen(false)}
          isEditing={!!editingContact}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Deletion"
      >
        <p className="text-lg text-gray-700 mb-6">Are you sure you want to delete this contact permanently?</p>
        <div className="flex justify-end space-x-3">
          <button onClick={() => setIsDeleteModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition">
            Cancel
          </button>
          <button onClick={confirmDelete} className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition shadow-md">
            Yes, Delete
          </button>
        </div>
      </Modal>

      {/* Bulk Delete Confirmation Modal */}
      <Modal
        isOpen={isBulkDeleteModalOpen}
        onClose={() => setIsBulkDeleteModalOpen(false)}
        title="Confirm Bulk Deletion"
      >
        <p className="text-lg text-gray-700 mb-6">
          Are you sure you want to delete <strong>{selectedContacts.length}</strong> contact(s) permanently?
        </p>
        <div className="flex justify-end space-x-3">
          <button onClick={() => setIsBulkDeleteModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition">
            Cancel
          </button>
          <button onClick={confirmBulkDelete} className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition shadow-md">
            Yes, Delete All
          </button>
        </div>
      </Modal>
    </>
  );
};

export default ContactsPage;