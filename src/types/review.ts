export interface ReviewCategory {
  category: string;
  rating: number;
}

export interface Review {
  id: number;
  type: string;
  status: string;
  rating: number | null;
  publicReview: string;
  reviewCategory: ReviewCategory[];
  submittedAt: string;
  guestName: string;
  listingName: string;
  channel?: string;
  approved?: boolean;
  displayOnWebsite?: boolean;
}

export interface PropertyPerformance {
  listingName: string;
  averageRating: number;
  totalReviews: number;
  categoryRatings: Record<string, number>;
  trendData: { date: string; rating: number }[];
}

export interface FilterOptions {
  rating?: number[];
  category?: string[];
  channel?: string[];
  dateRange?: { start: string; end: string };
  listingName?: string[];
}