import Contact from '../models/Contact.js';
import Company from '../models/Company.js';
import { sendContactAddedEmail } from '../utils/emailService.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get all contacts with pagination and filtering
export const getAllContacts = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 8;
        const skip = (page - 1) * limit;
        const companyId = req.query.companyId;

        // Build filter
        const filter = {};
        if (companyId) {
            filter.company = companyId;
        }

        const contacts = await Contact.find(filter)
            .populate('company', 'name industry')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Contact.countDocuments(filter);

        res.status(200).json({
            success: true,
            count: contacts.length,
            total: total,
            page: page,
            totalPages: Math.ceil(total / limit),
            data: contacts
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching contacts',
            error: error.message
        });
    }
};

// Get contact by ID
export const getContactById = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id).populate('company');

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found'
            });
        }

        res.status(200).json({
            success: true,
            data: contact
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching contact',
            error: error.message
        });
    }
};

// Create new contact
export const createContact = async (req, res) => {
    try {
        const { name, email, phone, company } = req.body;

        // Validation
        if (!name || !email || !phone || !company) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        // Verify company exists
        const companyExists = await Company.findById(company);
        if (!companyExists) {
            return res.status(404).json({
                success: false,
                message: 'Company not found'
            });
        }

        // Handle profile picture
        let profilePicture = '';
        if (req.file) {
            profilePicture = req.file.filename;
        }

        const contact = await Contact.create({
            name,
            email,
            phone,
            company,
            profilePicture
        });

        // Populate company data for response
        await contact.populate('company');

        // Send welcome email
        sendContactAddedEmail(email, companyExists.name).catch(err => {
            console.error('Email sending failed:', err);
        });

        res.status(201).json({
            success: true,
            message: 'Contact created successfully',
            data: contact
        });
    } catch (error) {
        // Delete uploaded file if contact creation fails
        if (req.file) {
            const filePath = path.join(__dirname, '../uploads', req.file.filename);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        res.status(500).json({
            success: false,
            message: 'Error creating contact',
            error: error.message
        });
    }
};

// Update contact
export const updateContact = async (req, res) => {
    try {
        const { name, email, phone, company } = req.body;

        // Find existing contact
        const existingContact = await Contact.findById(req.params.id);
        if (!existingContact) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found'
            });
        }

        // Verify company exists if provided
        if (company) {
            const companyExists = await Company.findById(company);
            if (!companyExists) {
                return res.status(404).json({
                    success: false,
                    message: 'Company not found'
                });
            }
        }

        // Handle new profile picture
        let profilePicture = existingContact.profilePicture;
        if (req.file) {
            // Delete old picture if exists
            if (existingContact.profilePicture) {
                const oldFilePath = path.join(__dirname, '../uploads', existingContact.profilePicture);
                if (fs.existsSync(oldFilePath)) {
                    fs.unlinkSync(oldFilePath);
                }
            }
            profilePicture = req.file.filename;
        }

        const contact = await Contact.findByIdAndUpdate(
            req.params.id,
            { name, email, phone, company, profilePicture },
            { new: true, runValidators: true }
        ).populate('company');

        res.status(200).json({
            success: true,
            message: 'Contact updated successfully',
            data: contact
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating contact',
            error: error.message
        });
    }
};

// Delete contact
export const deleteContact = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found'
            });
        }

        // Delete profile picture if exists
        if (contact.profilePicture) {
            const filePath = path.join(__dirname, '../uploads', contact.profilePicture);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        await Contact.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Contact deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting contact',
            error: error.message
        });
    }
};

// Bulk delete contacts
export const bulkDeleteContacts = async (req, res) => {
    try {
        const { ids } = req.body;

        if (!ids || !Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please provide an array of contact IDs'
            });
        }

        // Find all contacts to delete their images
        const contacts = await Contact.find({ _id: { $in: ids } });

        // Delete all profile pictures
        contacts.forEach(contact => {
            if (contact.profilePicture) {
                const filePath = path.join(__dirname, '../uploads', contact.profilePicture);
                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                }
            }
        });

        // Delete contacts from database
        const result = await Contact.deleteMany({ _id: { $in: ids } });

        res.status(200).json({
            success: true,
            message: `${result.deletedCount} contact(s) deleted successfully`,
            deletedCount: result.deletedCount
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting contacts',
            error: error.message
        });
    }
};
