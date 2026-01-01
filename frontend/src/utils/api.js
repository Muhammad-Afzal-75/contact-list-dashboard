import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// ============ COMPANY API ============

export const companyAPI = {
    // Get all companies
    getAll: async () => {
        const response = await api.get('/companies');
        return response.data;
    },

    // Get company by ID
    getById: async (id) => {
        const response = await api.get(`/companies/${id}`);
        return response.data;
    },

    // Create company
    create: async (companyData) => {
        const response = await api.post('/companies', companyData);
        return response.data;
    },

    // Update company
    update: async (id, companyData) => {
        const response = await api.put(`/companies/${id}`, companyData);
        return response.data;
    },

    // Delete company
    delete: async (id) => {
        const response = await api.delete(`/companies/${id}`);
        return response.data;
    }
};

// ============ CONTACT API ============

export const contactAPI = {
    // Get all contacts with pagination and filtering
    getAll: async (page = 1, limit = 8, companyId = null) => {
        let url = `/contacts?page=${page}&limit=${limit}`;
        if (companyId) {
            url += `&companyId=${companyId}`;
        }
        const response = await api.get(url);
        return response.data;
    },

    // Get contact by ID
    getById: async (id) => {
        const response = await api.get(`/contacts/${id}`);
        return response.data;
    },

    // Create contact with file upload
    create: async (contactData) => {
        const formData = new FormData();
        formData.append('name', contactData.name);
        formData.append('email', contactData.email);
        formData.append('phone', contactData.phone);
        formData.append('company', contactData.company);

        if (contactData.profilePicture) {
            formData.append('profilePicture', contactData.profilePicture);
        }

        const response = await api.post('/contacts', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    },

    // Update contact with optional file upload
    update: async (id, contactData) => {
        const formData = new FormData();
        formData.append('name', contactData.name);
        formData.append('email', contactData.email);
        formData.append('phone', contactData.phone);
        formData.append('company', contactData.company);

        if (contactData.profilePicture) {
            formData.append('profilePicture', contactData.profilePicture);
        }

        const response = await api.put(`/contacts/${id}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    },

    // Delete contact
    delete: async (id) => {
        const response = await api.delete(`/contacts/${id}`);
        return response.data;
    },

    // Bulk delete contacts
    bulkDelete: async (ids) => {
        const response = await api.post('/contacts/bulk-delete', { ids });
        return response.data;
    }
};

// Export utility function for getting image URL
export const getImageURL = (filename) => {
    if (!filename) return null;
    return `http://localhost:5000/uploads/${filename}`;
};

export default api;
