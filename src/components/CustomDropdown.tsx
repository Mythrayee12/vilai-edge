import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export interface DropdownOption {
  value: string;
  label: string;
  sublabel?: string;
  badge?: string;
}

interface CustomDropdownProps {
  label?: string;
  value: string;
  options: (string | DropdownOption)[];
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  className?: string;
}

export const CustomDropdown: React.FC<CustomDropdownProps> = ({
  label,
  value,
  options,
  onChange,
  placeholder = 'Select an option',
  error,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Normalize options to DropdownOption format
  const normalizedOptions: DropdownOption[] = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );

  const selectedOption = normalizedOptions.find((opt) => opt.value === value);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsOpen(!isOpen);
    }
  };

  return (
    <div className={`relative ${className}`} ref={containerRef}>
      {label && (
        <label className="block text-xs font-sans uppercase tracking-wider text-[#172B1E] font-semibold mb-2">
          {label}
        </label>
      )}

      {/* Dropdown Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`w-full px-4 py-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-all duration-200 cursor-pointer shadow-subtle ${
          isOpen
            ? 'border-[#2E8B32] ring-2 ring-[#2E8B32]/20 bg-white shadow-md'
            : error
            ? 'border-red-400 bg-red-50/20'
            : 'border-[#CFE6D4] hover:border-[#2E8B32] bg-white hover:bg-[#F8FAF7]'
        }`}
      >
        <div className="flex-1 min-w-0 pr-2">
          {selectedOption ? (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs sm:text-sm font-medium text-[#172B1E] truncate">
                {selectedOption.label}
              </span>
              {selectedOption.badge && (
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-[#E8F5E9] text-[#2E8B32] font-semibold border border-[#CFE6D4]">
                  {selectedOption.badge}
                </span>
              )}
            </div>
          ) : (
            <span className="text-xs sm:text-sm text-[#556B5A]/70">{placeholder}</span>
          )}
        </div>

        <div
          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180 bg-[#E8F5E9] text-[#2E8B32]' : 'bg-[#F8FAF7] text-[#556B5A]'
          }`}
        >
          <ChevronDown className="w-4 h-4 stroke-[2]" />
        </div>
      </button>

      {/* Dropdown Floating Menu with Animation */}
      {isOpen && (
        <div
          className="absolute z-50 mt-1.5 w-full bg-white rounded-2xl border-2 border-[#CFE6D4] shadow-elevated overflow-hidden py-1.5 animate-in fade-in zoom-in-95 duration-150 max-h-64 overflow-y-auto"
          role="listbox"
        >
          {normalizedOptions.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <div
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`px-4 py-2.5 mx-1.5 my-0.5 rounded-xl cursor-pointer text-xs sm:text-sm flex items-center justify-between gap-3 transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#E8F5E9] text-[#103D20] font-semibold'
                    : 'text-[#172B1E] hover:bg-[#F8FAF7] hover:text-[#2E8B32]'
                }`}
              >
                <div className="flex flex-col gap-0.5">
                  <span className="truncate">{opt.label}</span>
                  {opt.sublabel && (
                    <span className="text-[11px] text-[#556B5A] font-normal">{opt.sublabel}</span>
                  )}
                </div>

                {isSelected && (
                  <Check className="w-4 h-4 text-[#2E8B32] shrink-0 stroke-[2.5]" />
                )}
              </div>
            );
          })}
        </div>
      )}

      {error && <p className="text-[10px] text-red-600 mt-1">{error}</p>}
    </div>
  );
};
