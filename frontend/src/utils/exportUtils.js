// src/utils/exportUtils.js
import Papa from 'papaparse';

export const exportToCSV = (contacts) => {
    // Prepare data for export
    const exportData = contacts.map(contact => ({
        Name: contact.name,
        Email: contact.email,
        Phone: contact.phone,
        Company: contact.company?.name || 'N/A',
        'Created At': new Date(contact.createdAt).toLocaleDateString()
    }));

    // Convert to CSV
    const csv = Papa.unparse(exportData);

    // Create blob and download
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `contacts_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};
