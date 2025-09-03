import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';

const SearchBar = ({ onSearch, searchResults, onResultClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (value) => {
    setSearchTerm(value);
    setIsSearching(value?.length > 0);
    onSearch(value);
  };

  const clearSearch = () => {
    setSearchTerm('');
    setIsSearching(false);
    onSearch('');
  };

  return (
    <div className="relative">
      <div className="relative">
        <Input
          type="search"
          placeholder="Search privacy policy..."
          value={searchTerm}
          onChange={(e) => handleSearch(e?.target?.value)}
          className="pl-10 pr-10"
        />
        <Icon 
          name="Search" 
          size={18} 
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
        />
        {searchTerm && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
            aria-label="Clear search"
          >
            <Icon name="X" size={18} />
          </button>
        )}
      </div>
      {/* Search Results */}
      {isSearching && searchResults?.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-background border border-border rounded-lg shadow-floating z-50 max-h-64 overflow-y-auto">
          <div className="p-2">
            <div className="text-xs text-muted-foreground px-3 py-2 border-b border-border">
              {searchResults?.length} result{searchResults?.length !== 1 ? 's' : ''} found
            </div>
            {searchResults?.map((result, index) => (
              <button
                key={index}
                onClick={() => {
                  onResultClick(result?.sectionId);
                  clearSearch();
                }}
                className="w-full text-left px-3 py-2 hover:bg-muted rounded-lg transition-smooth"
              >
                <div className="space-y-1">
                  <div className="text-sm font-medium text-foreground">
                    {result?.sectionTitle}
                  </div>
                  <div className="text-xs text-muted-foreground line-clamp-2">
                    ...{result?.context}...
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
      {/* No Results */}
      {isSearching && searchResults?.length === 0 && searchTerm?.length > 2 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-background border border-border rounded-lg shadow-floating z-50">
          <div className="p-4 text-center">
            <Icon name="Search" size={24} className="text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              No results found for "{searchTerm}"
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;