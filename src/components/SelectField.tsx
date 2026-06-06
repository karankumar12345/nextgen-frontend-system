import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps {
  label?: string;
  icon?: React.ReactNode;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SelectField = ({
  label,
  icon,
  options,
  value,
  onChange,
  placeholder = "Select an option"
}: SelectFieldProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = options.find(opt => opt.value === value);

  return (
    <div className="w-full space-y-2" ref={dropdownRef}>
      {label && (
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400/80 transition-colors">
          {label}
        </label>
      )}
      
      <div className="relative">
        {/* Trigger Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full text-sm text-left transition-all duration-200 py-3.5 pl-11 pr-10 flex items-center justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/20 rounded-xl backdrop-blur-md border
            ${isOpen 
              ? 'border-blue-500 bg-white dark:bg-gray-950 text-gray-900 dark:text-white shadow-lg shadow-blue-500/5' 
              : 'border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/40 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-700'
            }`}
        >
          {/* Left Side Icon */}
          {icon && (
            <div className={`absolute left-4 transition-colors duration-200 ${isOpen ? 'text-blue-500 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}`}>
              {icon}
            </div>
          )}

          {/* Display Label or Placeholder */}
          <span className={`truncate ${!selectedOption ? 'text-gray-400 dark:text-gray-500' : 'text-gray-900 dark:text-gray-200 font-medium'}`}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>

          {/* Right Side Chevron Arrow */}
          <div className={`absolute right-4 text-gray-400 dark:text-gray-500 transition-transform duration-200 ${isOpen ? 'transform rotate-180 text-blue-500 dark:text-blue-400' : ''}`}>
            <ChevronDown className="w-4 h-4" />
          </div>
        </button>

        {/* Custom Premium Dropdown Menu */}
        {isOpen && (
          <div className="absolute z-50 w-full mt-2 border rounded-xl shadow-xl max-h-60 overflow-y-auto p-1.5 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-150 scrollbar-thin
            bg-white/95 dark:bg-gray-900/95 
            border-gray-100 dark:border-gray-800/80 
            shadow-gray-200/50 dark:shadow-black/80 
            scrollbar-thumb-gray-200 dark:scrollbar-thumb-gray-800"
          >
            {options.length === 0 ? (
              <div className="px-4 py-3 text-sm text-gray-400 dark:text-gray-500 text-center">
                No options available
              </div>
            ) : (
              options.map((option) => {
                const isSelected = option.value === value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 my-0.5 rounded-lg text-sm text-left transition-all duration-150 group
                      ${isSelected 
                        ? 'bg-blue-50 dark:bg-blue-600/20 border border-blue-100 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 font-semibold' 
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/[0.04] hover:text-gray-900 dark:hover:text-white'
                      }`}
                  >
                    <span className="truncate">{option.label}</span>
                    
                    {/* Tick icon when active */}
                    {isSelected && (
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 ml-2" />
                    )}
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SelectField;