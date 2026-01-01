import React from 'react';
import Select from 'react-select';

const CompanySelect = ({ value, onChange, companies, isLoading, placeholder = "Select Company", required = false }) => {
    const options = companies.map(company => ({
        value: company._id,
        label: company.name
    }));

    const selectedOption = options.find(opt => opt.value === value) || null;

    const customStyles = {
        control: (provided, state) => ({
            ...provided,
            borderColor: state.isFocused ? '#4F46E5' : '#D1D5DB',
            boxShadow: state.isFocused ? '0 0 0 1px #4F46E5' : 'none',
            '&:hover': {
                borderColor: '#4F46E5'
            },
            minHeight: '42px',
            borderRadius: '0.375rem'
        }),
        option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected
                ? '#4F46E5'
                : state.isFocused
                    ? '#E0E7FF'
                    : 'white',
            color: state.isSelected ? 'white' : '#1F2937',
            '&:active': {
                backgroundColor: '#4338CA'
            }
        }),
        placeholder: (provided) => ({
            ...provided,
            color: '#9CA3AF'
        })
    };

    return (
        <Select
            value={selectedOption}
            onChange={(option) => onChange(option ? option.value : '')}
            options={options}
            isLoading={isLoading}
            isClearable
            placeholder={placeholder}
            styles={customStyles}
            required={required}
        />
    );
};

export default CompanySelect;
