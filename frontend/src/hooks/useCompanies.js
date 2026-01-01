// src/hooks/useCompanies.js
import { useState, useEffect } from 'react';
import { companyAPI } from '../utils/api';
import toast from 'react-hot-toast';

export const useCompanies = () => {
    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // Fetch companies from API
    const fetchCompanies = async () => {
        try {
            setLoading(true);
            const response = await companyAPI.getAll();

            if (response.success) {
                setCompanies(response.data);
            }
        } catch (error) {
            console.error('Error fetching companies:', error);
            toast.error('Failed to fetch companies');
        } finally {
            setLoading(false);
        }
    };

    // Initial fetch
    useEffect(() => {
        fetchCompanies();
    }, []);

    // Filtered companies based on search
    const filteredCompanies = companies.filter(company =>
        company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (company.industry && company.industry.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    // Add company
    const addCompany = async (companyData) => {
        try {
            setLoading(true);
            const response = await companyAPI.create(companyData);

            if (response.success) {
                toast.success(response.message || 'Company added successfully');
                fetchCompanies();
            }
        } catch (error) {
            console.error('Error adding company:', error);
            toast.error(error.response?.data?.message || 'Failed to add company');
            throw error;
        } finally {
            setLoading(false);
        }
    };

    // Update company
    const updateCompany = async (id, companyData) => {
        try {
            setLoading(true);
            const response = await companyAPI.update(id, companyData);

            if (response.success) {
                toast.success(response.message || 'Company updated successfully');
                fetchCompanies();
            }
        } catch (error) {
            console.error('Error updating company:', error);
            toast.error(error.response?.data?.message || 'Failed to update company');
            throw error;
        } finally {
            setLoading(false);
        }
    };

    // Delete company
    const deleteCompany = async (id) => {
        try {
            setLoading(true);
            const response = await companyAPI.delete(id);

            if (response.success) {
                toast.success(response.message || 'Company deleted successfully');
                fetchCompanies();
            }
        } catch (error) {
            console.error('Error deleting company:', error);
            toast.error(error.response?.data?.message || 'Failed to delete company');
        } finally {
            setLoading(false);
        }
    };

    const handleSearchChange = (term) => {
        setSearchTerm(term);
    };

    return {
        companies: filteredCompanies,
        allCompanies: companies,
        loading,
        searchTerm,
        addCompany,
        updateCompany,
        deleteCompany,
        handleSearchChange,
        refreshCompanies: fetchCompanies
    };
};
