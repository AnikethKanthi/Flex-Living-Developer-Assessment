import React from 'react';
import { Star, Calendar, MapPin, Eye, EyeOff, Check, X } from 'lucide-react';
import { Review } from '../../types/review';

interface ReviewCardProps {
  review: Review;
  onApprovalChange: (reviewId: number, approved: boolean, displayOnWebsite: boolean) => void;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review, onApprovalChange }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const getRatingColor = (rating: number | null) => {
    if (!rating) return 'text-gray-400';
    if (rating >= 9) return 'text-green-600';
    if (rating >= 7) return 'text-blue-600';
    if (rating >= 5) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusBadge = (approved?: boolean) => {
    if (approved === true) {
      return <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">Approved</span>;
    } else if (approved === false) {
      return <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">Rejected</span>;
    }
    return <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">Pending</span>;
  };

  const averageRating = review.reviewCategory.length > 0 
    ? review.reviewCategory.reduce((sum, cat) => sum + cat.rating, 0) / review.reviewCategory.length
    : review.rating || 0;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="font-semibold text-gray-900">{review.guestName}</h3>
            {getStatusBadge(review.approved)}
            <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {review.channel}
            </span>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
            <div className="flex items-center space-x-1">
              <MapPin className="h-4 w-4" />
              <span className="truncate max-w-xs">{review.listingName}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(review.submittedAt)}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Star className={`h-5 w-5 fill-current ${getRatingColor(averageRating)}`} />
          <span className={`font-semibold ${getRatingColor(averageRating)}`}>
            {averageRating.toFixed(1)}
          </span>
        </div>
      </div>

      <p className="text-gray-700 mb-4 leading-relaxed">{review.publicReview}</p>

      {review.reviewCategory.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
          {review.reviewCategory.map((category, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-2">
              <div className="text-xs text-gray-600 capitalize mb-1">
                {category.category.replace('_', ' ')}
              </div>
              <div className="flex items-center space-x-1">
                <Star className="h-3 w-3 fill-current text-yellow-500" />
                <span className="text-sm font-medium">{category.rating}/10</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          {review.displayOnWebsite ? (
            <div className="flex items-center space-x-1 text-green-600">
              <Eye className="h-4 w-4" />
              <span>Visible on website</span>
            </div>
          ) : (
            <div className="flex items-center space-x-1 text-gray-500">
              <EyeOff className="h-4 w-4" />
              <span>Hidden from website</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onApprovalChange(review.id, false, false)}
            className="flex items-center space-x-1 px-3 py-1.5 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
            disabled={review.approved === false}
          >
            <X className="h-4 w-4" />
            <span>Reject</span>
          </button>
          
          <button
            onClick={() => onApprovalChange(review.id, true, false)}
            className="flex items-center space-x-1 px-3 py-1.5 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Check className="h-4 w-4" />
            <span>Approve</span>
          </button>
          
          <button
            onClick={() => onApprovalChange(review.id, true, true)}
            className="flex items-center space-x-1 px-3 py-1.5 text-sm bg-green-600 text-white hover:bg-green-700 rounded-lg transition-colors"
          >
            <Eye className="h-4 w-4" />
            <span>Show on site</span>
          </button>
        </div>
      </div>
    </div>
  );
};