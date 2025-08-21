import { useState, useEffect } from 'react';

export default function ProgressBar({ value, onChange, label }) {
  const [inputValue, setInputValue] = useState(value || 0);

  useEffect(() => {
    setInputValue(value || 0);
  }, [value]);

  const handleInputChange = (e) => {
    let newValue = parseInt(e.target.value) || 0;
    
    // Clamp value between 0 and 100
    if (newValue > 100) newValue = 100;
    if (newValue < 0) newValue = 0;
    
    setInputValue(newValue);
    onChange(newValue);
  };

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between items-center">
        <label className="text-[#1e1e1e] font-bold text-sm uppercase tracking-wide">
          {label}
        </label>
        <input
          type="number"
          min="0"
          max="100"
          value={inputValue}
          onChange={handleInputChange}
          className="w-16 px-2 py-1 border border-gray-300 rounded text-center text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          aria-label={`${label} rating out of 100`}
        />
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 relative">
        <div
          className="bg-gradient-to-r from-amber-500 to-orange-600 h-3 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${inputValue}%` }}
          role="progressbar"
          aria-valuenow={inputValue}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label={`${label} rating: ${inputValue} out of 100`}
        />
        <div className="absolute inset-0 rounded-full border border-gray-300"></div>
      </div>
    </div>
  );
}