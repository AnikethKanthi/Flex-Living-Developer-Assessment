import React, { useState, useMemo } from 'react';
import { Header } from './components/Layout/Header';
import { FilterPanel } from './components/Dashboard/FilterPanel';
import { ReviewCard } from './components/Dashboard/ReviewCard';
import { Analytics } from './components/Dashboard/Analytics';
import { PropertyCard } from './components/Properties/PropertyCard';
import { PropertyDetail } from './components/Properties/PropertyDetail';
import { useReviews } from './hooks/useReviews';
import { FilterOptions } from './types/review';
import { Search, BarChart3, Grid, List } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null);
  
  const { reviews, loading, error, updateReviewApproval, filterReviews } = useReviews();
  
  const filteredReviews = useMemo(() => {
    let filtered = filterReviews(reviews, filters);
    
    if (searchTerm) {
      filtered = filtered.filter(review =>
        review.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        review.publicReview.toLowerCase().includes(searchTerm.toLowerCase()) ||
        review.listingName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return filtered;
  }, [reviews, filters, searchTerm, filterReviews]);

  const availableListings = useMemo(() => {
    return [...new Set(reviews.map(review => review.listingName))];
  }, [reviews]);

  const propertiesData = useMemo(() => {
    return availableListings.map(listing => ({
      name: listing,
      reviews: reviews.filter(r => r.listingName === listing)
    }));
  }, [availableListings, reviews]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-xl font-semibold mb-2">Error loading reviews</div>
          <div className="text-gray-600">{error}</div>
        </div>
      </div>
    );
  }

  if (selectedProperty) {
    const propertyReviews = reviews.filter(r => r.listingName === selectedProperty);
    return (
      <PropertyDetail
        listingName={selectedProperty}
        reviews={propertyReviews}
        onBack={() => setSelectedProperty(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Reviews Dashboard</h2>
                <p className="text-gray-600">Manage and analyze guest reviews across all properties</p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setShowAnalytics(!showAnalytics)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    showAnalytics
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <BarChart3 className="h-4 w-4" />
                  <span>Analytics</span>
                </button>
                <div className="flex items-center bg-white border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-l-lg transition-colors ${
                      viewMode === 'list' ? 'bg-gray-100 text-gray-900' : 'text-gray-600'
                    }`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-r-lg transition-colors ${
                      viewMode === 'grid' ? 'bg-gray-100 text-gray-900' : 'text-gray-600'
                    }`}
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {showAnalytics && (
              <Analytics reviews={filteredReviews} />
            )}

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Filters */}
              <div className="lg:col-span-1">
                <FilterPanel
                  filters={filters}
                  onFiltersChange={setFilters}
                  availableListings={availableListings}
                />
              </div>

              {/* Reviews */}
              <div className="lg:col-span-3 space-y-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search reviews, guests, or properties..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Reviews List */}
                <div className="space-y-4">
                  {filteredReviews.length > 0 ? (
                    filteredReviews.map(review => (
                      <ReviewCard
                        key={review.id}
                        review={review}
                        onApprovalChange={updateReviewApproval}
                      />
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <div className="text-gray-400 text-lg">No reviews found</div>
                      <div className="text-gray-600 mt-2">Try adjusting your filters or search terms</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'properties' && (
          <div className="space-y-6">
            {/* Properties Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Properties</h2>
                <p className="text-gray-600">View detailed performance and reviews for each property</p>
              </div>
            </div>

            {/* Properties Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {propertiesData.map(property => (
                <PropertyCard
                  key={property.name}
                  listingName={property.name}
                  reviews={property.reviews}
                  onSelect={() => setSelectedProperty(property.name)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;