// src/App.jsx (Corrected for Main.jsx setup)

import React from 'react';
// BrowserRouter as Router ko hata denge, sirf Hooks aur Components use karenge
import { Routes, Route, Navigate } from 'react-router-dom';
import ContactsPage from './pages/Contacts';
import ContactDetailPage from './pages/ContactDetailPage';
import CompaniesPage from './pages/Companies';
import DashboardLayout from './layout/DashboardLayout';

function App() {
  return (
    // <Router> tags ko hata diya gaya hai!
    // Routing context ab main.jsx se aa raha hai.
    <Routes>
      {/* Layout ke andar saare main pages */}
      {/* Yeh Route DashboardLayout ko saare children routes par apply karega */}
      <Route element={<DashboardLayout />}>

        {/* Base path redirect */}
        <Route path="/" element={<Navigate to="/contacts" replace />} />

        {/* Contact List Page */}
        <Route path="/contacts" element={<ContactsPage />} />

        {/* Contact Detail Page */}
        <Route path="/contact/:contactId" element={<ContactDetailPage />} />

        {/* Companies Page */}
        <Route path="/companies" element={<CompaniesPage />} />

      </Route>

      {/* 404 Route (Layout ke bahar) */}
      <Route path="*" element={
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <h1 className="text-4xl font-bold text-red-600">404 | Page Not Found</h1>
        </div>
      } />
    </Routes>
  );
}

export default App;