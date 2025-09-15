import { Review, PropertyPerformance } from '../types/review';

const API_BASE = '/api';

export const api = {
  async getReviews(): Promise<Review[]> {
    const response = await fetch(`${API_BASE}/reviews/hostaway`);
    if (!response.ok) {
      throw new Error('Failed to fetch reviews');
    }
    return response.json();
  },

  async updateReviewApproval(reviewId: number, approved: boolean, displayOnWebsite: boolean): Promise<void> {
    const response = await fetch(`${API_BASE}/reviews/${reviewId}/approval`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ approved, displayOnWebsite }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to update review approval');
    }
  },

  async getPropertyPerformance(): Promise<PropertyPerformance[]> {
    const response = await fetch(`${API_BASE}/analytics/properties`);
    if (!response.ok) {
      throw new Error('Failed to fetch property performance');
    }
    return response.json();
  },

  async getGoogleReviews(placeId?: string): Promise<any[]> {
    const url = placeId ? 
      `${API_BASE}/reviews/google?placeId=${placeId}` : 
      `${API_BASE}/reviews/google`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch Google reviews');
    }
    return response.json();
  }
};