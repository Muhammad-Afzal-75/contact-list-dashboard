// src/pages/ContactDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { contactAPI, getImageURL } from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const ContactDetailPage = () => {
  const { contactId } = useParams();
  const navigate = useNavigate();
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContactDetails();
  }, [contactId]);

  const fetchContactDetails = async () => {
    try {
      setLoading(true);
      const response = await contactAPI.getById(contactId);

      if (response.success) {
        setContact(response.data);
      } else {
        toast.error('Contact not found');
        navigate('/contacts', { replace: true });
      }
    } catch (error) {
      console.error('Error fetching contact:', error);
      toast.error('Failed to load contact details');
      navigate('/contacts', { replace: true });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!contact) {
    return (
      <div className="p-10 text-center text-xl text-gray-500">
        Contact not found
      </div>
    );
  }

  const imageUrl = getImageURL(contact.profilePicture);

  // Helper component for clean display
  const DetailItem = ({ label, value, isLink = false, linkType = '' }) => (
    <div className="flex justify-between py-4 border-b last:border-b-0">
      <p className="text-lg font-medium text-gray-500">{label}</p>
      {isLink ? (
        <a
          href={linkType === 'email' ? `mailto:${value}` : `tel:${value}`}
          className="text-lg font-semibold text-indigo-600 hover:text-indigo-800 hover:underline transition"
        >
          {value || 'N/A'}
        </a>
      ) : (
        <span className="text-lg font-semibold text-gray-800">{value || 'N/A'}</span>
      )}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate('/contacts')}
        className="mb-6 text-indigo-600 hover:text-indigo-800 font-medium flex items-center transition duration-150"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Contacts List
      </button>

      <div className="bg-white p-8 rounded-2xl shadow-2xl border border-indigo-100">
        {/* Header with Profile Picture */}
        <div className="flex items-center mb-8 pb-6 border-b-4 border-indigo-500">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={contact.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-indigo-200 mr-6"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-3xl border-4 border-indigo-200 mr-6">
              {contact.name.charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
              {contact.name}
            </h1>
            <p className="text-lg text-gray-600">
              {contact.company?.name || 'No Company'}
            </p>
          </div>
        </div>

        {/* Contact Details */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Information</h2>

          <DetailItem
            label="Full Name"
            value={contact.name}
          />

          <DetailItem
            label="Email Address"
            value={contact.email}
            isLink={true}
            linkType="email"
          />

          <DetailItem
            label="Phone Number"
            value={contact.phone}
            isLink={true}
            linkType="phone"
          />

          <DetailItem
            label="Company"
            value={contact.company?.name}
          />

          {contact.company?.industry && (
            <DetailItem
              label="Industry"
              value={contact.company.industry}
            />
          )}

          {contact.company?.website && (
            <div className="flex justify-between py-4 border-b">
              <p className="text-lg font-medium text-gray-500">Company Website</p>
              <a
                href={contact.company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-indigo-600 hover:text-indigo-800 hover:underline transition"
              >
                Visit Website →
              </a>
            </div>
          )}

          <DetailItem
            label="Added On"
            value={new Date(contact.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          />

          <DetailItem
            label="Last Updated"
            value={new Date(contact.updatedAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={() => navigate('/contacts')}
            className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-md font-medium"
          >
            Back to Contacts
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactDetailPage;