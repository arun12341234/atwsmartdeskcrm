import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useDebounce } from '@/hooks/useDebounce';
import { DEBOUNCE_TIME_MS } from '@/lib/utils/constants';

interface SearchBarProps {
  /**
   * Placeholder text for the input field.
   */
  placeholder: string;
  /**
   * Callback function that is triggered with the debounced search term.
   */
  onSearchChange: (searchTerm: string) => void;
  /**
   * Optional initial value for the search bar.
   */
  initialValue?: string;
}

/**
 * A reusable, debounced search bar component.
 */
export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder,
  onSearchChange,
  initialValue = '',
}) => {
  const [searchTerm, setSearchTerm] = useState(initialValue);
  
  // Use the debounce hook
  const debouncedSearchTerm = useDebounce(searchTerm, DEBOUNCE_TIME_MS);

  // Effect to call the onSearchChange callback when the debounced term changes
  useEffect(() => {
    // We only call the callback if the debounced term is different
    // This avoids firing on initial load if initialValue is empty
    if (debouncedSearchTerm !== initialValue) {
      onSearchChange(debouncedSearchTerm);
    }
    // We only want this effect to run when the debounced term changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchTerm, onSearchChange]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="relative w-full">
      <div className="absolute left-3 top-1/2 -translate-y-1/2">
        <Search className="w-4 h-4 text-gray-400" />
      </div>
      <Input
        type="search"
        placeholder={placeholder}
        value={searchTerm}
        onChange={handleChange}
        className="pl-9" // Add padding to the left for the icon
      />
    </div>
  );
};

