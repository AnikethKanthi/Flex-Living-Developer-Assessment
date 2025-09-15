import React, { useState } from 'react';
import { Filter, X, ChevronDown } from 'lucide-react';
import { FilterOptions } from '../../types/review';

interface FilterPanelProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  availableListings: string[];
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ 
  filters, 
  onFiltersChange, 
  availableListings 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const ratingOptions = [
    { value: 5, label: '5 Stars (9.0+)' },
    { value: 4, label: '4 Stars (7.0-8.9)' },
    { value: 3, label: '3 Stars (5.0-6.9)' },
    { value: 2, label: '2 Stars (3.0-4.9)' },
    { value: 1, label: '1 Star (< 3.0)' },
  ];

  const categoryOptions = [
    'cleanliness',
    'communication', 
    'respect_house_rules',
    'location',
    'value'
  ];

  const channelOptions = ['Airbnb', 'Booking.com', 'Direct'];

  const handleRatingChange = (rating: number) => {
    const currentRatings = filters.rating || [];
    const newRatings = currentRatings.includes(rating)
      ? currentRatings.filter(r => r !== rating)
      : [...currentRatings, rating];
    
    onFiltersChange({ ...filters, rating: newRatings });
  };

  const handleCategoryChange = (category: string) => {
    const currentCategories = filters.category || [];
    const newCategories = currentCategories.includes(category)
      ? currentCategories.filter(c => c !== category)
      : [...currentCategories, category];
    
    onFiltersChange({ ...filters, category: newCategories });
  };

  const handleChannelChange = (channel: string) => {
    const currentChannels = filters.channel || [];
    const newChannels = currentChannels.includes(channel)
      ? currentChannels.filter(c => c !== channel)
      : [...currentChannels, channel];
    
    onFiltersChange({ ...filters, channel: newChannels });
  };

  const handleListingChange = (listing: string) => {
    const currentListings = filters.listingName || [];
    const newListings = currentListings.includes(listing)
      ? currentListings.filter(l => l !== listing)
      : [...currentListings, listing];
    
    onFiltersChange({ ...filters, listingName: newListings });
  };

  const clearFilters = () => {
    onFiltersChange({});
  };

  const hasActiveFilters = Object.keys(filters).length > 0;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-gray-600" />
          <h3 className="font-semibold text-gray-900">Filters</h3>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-red-600 hover:text-red-700 flex items-center space-x-1"
            >
              <X className="h-4 w-4" />
              <span>Clear all</span>
            </button>
          )}
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-1 hover:bg-gray-100 rounded"
        >
          <ChevronDown className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {isExpanded && (
        <div className="space-y-6">
          {/* Rating Filter */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Rating</h4>
            <div className="space-y-2">
              {ratingOptions.map(option => (
                <label key={option.value} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={(filters.rating || []).includes(option.value)}
                    onChange={() => handleRatingChange(option.value)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Categories</h4>
            <div className="space-y-2">
              {categoryOptions.map(category => (
                <label key={category} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={(filters.category || []).includes(category)}
                    onChange={() => handleCategoryChange(category)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700 capitalize">
                    {category.replace('_', ' ')}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Channel Filter */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Channel</h4>
            <div className="space-y-2">
              {channelOptions.map(channel => (
                <label key={channel} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={(filters.channel || []).includes(channel)}
                    onChange={() => handleChannelChange(channel)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">{channel}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Listing Filter */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Properties</h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {availableListings.map(listing => (
                <label key={listing} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={(filters.listingName || []).includes(listing)}
                    onChange={() => handleListingChange(listing)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">{listing}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};