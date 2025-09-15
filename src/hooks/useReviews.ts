import { useState, useEffect } from 'react';
import { Review, FilterOptions } from '../types/review';
import { api } from '../utils/api';

export const useReviews = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const data = await api.getReviews();
      setReviews(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch reviews');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const updateReviewApproval = async (reviewId: number, approved: boolean, displayOnWebsite: boolean) => {
    try {
      await api.updateReviewApproval(reviewId, approved, displayOnWebsite);
      setReviews(prev => prev.map(review => 
        review.id === reviewId 
          ? { ...review, approved, displayOnWebsite }
          : review
      ));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update review');
    }
  };

  const filterReviews = (reviews: Review[], filters: FilterOptions): Review[] => {
    return reviews.filter(review => {
      // Rating filter
      if (filters.rating && filters.rating.length > 0) {
        const rating = review.rating || 0;
        const matchesRating = filters.rating.some(r => {
          if (r === 5) return rating >= 9;
          if (r === 4) return rating >= 7 && rating < 9;
          if (r === 3) return rating >= 5 && rating < 7;
          if (r === 2) return rating >= 3 && rating < 5;
          if (r === 1) return rating < 3;
          return false;
        });
        if (!matchesRating) return false;
      }

      // Category filter
      if (filters.category && filters.category.length > 0) {
        const hasCategory = review.reviewCategory.some(cat => 
          filters.category!.includes(cat.category)
        );
        if (!hasCategory) return false;
      }

      // Channel filter
      if (filters.channel && filters.channel.length > 0) {
        if (!review.channel || !filters.channel.includes(review.channel)) {
          return false;
        }
      }

      // Listing filter
      if (filters.listingName && filters.listingName.length > 0) {
        if (!filters.listingName.includes(review.listingName)) {
          return false;
        }
      }

      // Date range filter
      if (filters.dateRange) {
        const reviewDate = new Date(review.submittedAt);
        const start = new Date(filters.dateRange.start);
        const end = new Date(filters.dateRange.end);
        if (reviewDate < start || reviewDate > end) {
          return false;
        }
      }

      return true;
    });
  };

  return {
    reviews,
    loading,
    error,
    updateReviewApproval,
    filterReviews,
    refetch: fetchReviews
  };
};