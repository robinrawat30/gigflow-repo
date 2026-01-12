import React from 'react';

const Input = ({ label, ...props }) => {
    return (
        <div className="mb-4">
            {label && <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">{label}</label>}
            <input
                className="w-full px-5 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all duration-200 placeholder:text-gray-400"
                {...props}
            />
        </div>
    );
};

export default Input;
