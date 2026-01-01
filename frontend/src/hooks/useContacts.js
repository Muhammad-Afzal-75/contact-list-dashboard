// src/hooks/useContacts.js
import { useState, useEffect } from 'react';
import { contactAPI } from '../utils/api';
import toast from 'react-hot-toast';

export const useContacts = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [selectedCompany, setSelectedCompany] = useState(null);
    const [selectedContacts, setSelectedContacts] = useState([]);

    const ITEMS_PER_PAGE = 8;

    // Fetch contacts from API
    const fetchContacts = async (page = currentPage, companyId = selectedCompany) => {
        try {
            setLoading(true);
            const response = await contactAPI.getAll(page, ITEMS_PER_PAGE, companyId);

            if (response.success) {
                setContacts(response.data);
                setTotalPages(response.totalPages);
                setTotalCount(response.total);
                setCurrentPage(response.page);
            }
        } catch (error) {
            console.error('Error fetching contacts:', error);
            toast.error('Failed to fetch contacts');
        } finally {
            setLoading(false);
        }
    };

    // Initial fetch
    useEffect(() => {
        fetchContacts();
    }, []);

    // Refetch when company filter changes
    useEffect(() => {
        setCurrentPage(1);
        fetchContacts(1, selectedCompany);
    }, [selectedCompany]);

    // Add contact
    const addContact = async (contactData) => {
        try {
            setLoading(true);
            const response = await contactAPI.create(contactData);

            if (response.success) {
                toast.success(response.message || 'Contact added successfully');
                fetchContacts(1); // Refresh to first page
                setCurrentPage(1);
            }
        } catch (error) {
            console.error('Error adding contact:', error);
            toast.error(error.response?.data?.message || 'Failed to add contact');
            throw error;
        } finally {
            setLoading(false);
        }
    };

    // Update contact
    const updateContact = async (id, contactData) => {
        try {
            setLoading(true);
            const response = await contactAPI.update(id, contactData);

            if (response.success) {
                toast.success(response.message || 'Contact updated successfully');
                fetchContacts(); // Refresh current page
            }
        } catch (error) {
            console.error('Error updating contact:', error);
            toast.error(error.response?.data?.message || 'Failed to update contact');
            throw error;
        } finally {
            setLoading(false);
        }
    };

    // Delete contact
    const deleteContact = async (id) => {
        try {
            setLoading(true);
            const response = await contactAPI.delete(id);

            if (response.success) {
                toast.success(response.message || 'Contact deleted successfully');

                // If current page becomes empty, go to previous page
                if (contacts.length === 1 && currentPage > 1) {
                    fetchContacts(currentPage - 1);
                } else {
                    fetchContacts();
                }

                // Remove from selected if it was selected
                setSelectedContacts(prev => prev.filter(cId => cId !== id));
            }
        } catch (error) {
            console.error('Error deleting contact:', error);
            toast.error(error.response?.data?.message || 'Failed to delete contact');
        } finally {
            setLoading(false);
        }
    };

    // Bulk delete contacts
    const bulkDeleteContacts = async () => {
        if (selectedContacts.length === 0) {
            toast.error('No contacts selected');
            return;
        }

        try {
            setLoading(true);
            const response = await contactAPI.bulkDelete(selectedContacts);

            if (response.success) {
                toast.success(response.message || `${response.deletedCount} contact(s) deleted`);
                setSelectedContacts([]);

                // Refresh contacts
                if (contacts.length === selectedContacts.length && currentPage > 1) {
                    fetchContacts(currentPage - 1);
                } else {
                    fetchContacts();
                }
            }
        } catch (error) {
            console.error('Error bulk deleting contacts:', error);
            toast.error(error.response?.data?.message || 'Failed to delete contacts');
        } finally {
            setLoading(false);
        }
    };

    // Pagination
    const goToNextPage = () => {
        if (currentPage < totalPages) {
            fetchContacts(currentPage + 1);
        }
    };

    const goToPrevPage = () => {
        if (currentPage > 1) {
            fetchContacts(currentPage - 1);
        }
    };

    // Company filter
    const handleCompanyFilter = (companyId) => {
        setSelectedCompany(companyId);
    };

    // Selection handlers
    const toggleContactSelection = (contactId) => {
        setSelectedContacts(prev => {
            if (prev.includes(contactId)) {
                return prev.filter(id => id !== contactId);
            } else {
                return [...prev, contactId];
            }
        });
    };

    const toggleSelectAll = () => {
        if (selectedContacts.length === contacts.length) {
            setSelectedContacts([]);
        } else {
            setSelectedContacts(contacts.map(c => c._id));
        }
    };

    const isAllSelected = contacts.length > 0 && selectedContacts.length === contacts.length;

    return {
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
        toggleSelectAll,
        refreshContacts: fetchContacts
    };
};