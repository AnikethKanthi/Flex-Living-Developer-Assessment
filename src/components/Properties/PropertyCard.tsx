import React from 'react';
import { MapPin, Star, Users, Eye } from 'lucide-react';
import { Review } from '../../types/review';

interface PropertyCardProps {
  listingName: string;
  reviews: Review[];
  onSelect: () => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ listingName, reviews, onSelect }) => {
  const totalReviews = reviews.length;
  const approvedReviews = reviews.filter(r => r.approved).length;
  const websiteReviews = reviews.filter(r => r.displayOnWebsite).length;
  
  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => {
        const rating = review.reviewCategory.length > 0
          ? review.reviewCategory.reduce((catSum, cat) => catSum + cat.rating, 0) / review.reviewCategory.length
          : review.rating || 0;
        return sum + rating;
      }, 0) / reviews.length
    : 0;

  const getRatingColor = (rating: number) => {
    if (rating >= 9) return 'text-green-600';
    if (rating >= 7) return 'text-blue-600';
    if (rating >= 5) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getPropertyImage = (name: string) => {
    // Generate consistent placeholder images based on property name
    const seed = name.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
    const imageId = (seed % 20) + 1;
    return `https://images.pexels.com/photos/323${imageId.toString().padStart(3, '0')}/pexels-photo-323${imageId.toString().padStart(3, '0')}.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop`;
  };

  return (
    <div 
      className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
      onClick={onSelect}
    >
      <div className="aspect-video overflow-hidden">
        <img
          src={getPropertyImage(listingName)}
          alt={listingName}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-semibold text-gray-900 text-lg leading-tight">{listingName}</h3>
          <div className="flex items-center space-x-1 ml-2">
            <Star className={`h-5 w-5 fill-current ${getRatingColor(averageRating)}`} />
            <span className={`font-semibold ${getRatingColor(averageRating)}`}>
              {averageRating.toFixed(1)}
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-1 text-gray-600 mb-4">
          <MapPin className="h-4 w-4" />
          <span className="text-sm">London, UK</span>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center justify-center space-x-1 mb-1">
              <Users className="h-4 w-4 text-gray-600" />
            </div>
            <div className="text-lg font-semibold text-gray-900">{totalReviews}</div>
            <div className="text-xs text-gray-600">Total</div>
          </div>
          
          <div className="bg-green-50 rounded-lg p-3">
            <div className="flex items-center justify-center space-x-1 mb-1">
              <Star className="h-4 w-4 text-green-600" />
            </div>
            <div className="text-lg font-semibold text-green-800">{approvedReviews}</div>
            <div className="text-xs text-green-600">Approved</div>
          </div>
          
          <div className="bg-blue-50 rounded-lg p-3">
            <div className="flex items-center justify-center space-x-1 mb-1">
              <Eye className="h-4 w-4 text-blue-600" />
            </div>
            <div className="text-lg font-semibold text-blue-800">{websiteReviews}</div>
            <div className="text-xs text-blue-600">Live</div>
          </div>
        </div>
      </div>
    </div>
  );
};