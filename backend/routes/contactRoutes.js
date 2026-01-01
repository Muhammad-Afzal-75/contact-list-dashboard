import express from 'express';
import {
    getAllContacts,
    getContactById,
    createContact,
    updateContact,
    deleteContact,
    bulkDeleteContacts
} from '../controllers/contactController.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getAllContacts);
router.get('/:id', getContactById);
router.post('/', upload.single('profilePicture'), createContact);
router.put('/:id', upload.single('profilePicture'), updateContact);
router.delete('/:id', deleteContact);
router.post('/bulk-delete', bulkDeleteContacts);

export default router;
