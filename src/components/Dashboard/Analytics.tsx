import React from 'react';
import { TrendingUp, Star, Users, Building2 } from 'lucide-react';
import { Review } from '../../types/review';

interface AnalyticsProps {
  reviews: Review[];
}

export const Analytics: React.FC<AnalyticsProps> = ({ reviews }) => {
  const totalReviews = reviews.length;
  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => {
        const rating = review.reviewCategory.length > 0
          ? review.reviewCategory.reduce((catSum, cat) => catSum + cat.rating, 0) / review.reviewCategory.length
          : review.rating || 0;
        return sum + rating;
      }, 0) / reviews.length
    : 0;

  const approvedReviews = reviews.filter(r => r.approved).length;
  const websiteReviews = reviews.filter(r => r.displayOnWebsite).length;
  const uniqueProperties = [...new Set(reviews.map(r => r.listingName))].length;

  const ratingDistribution = {
    5: reviews.filter(r => (r.rating || 0) >= 9).length,
    4: reviews.filter(r => (r.rating || 0) >= 7 && (r.rating || 0) < 9).length,
    3: reviews.filter(r => (r.rating || 0) >= 5 && (r.rating || 0) < 7).length,
    2: reviews.filter(r => (r.rating || 0) >= 3 && (r.rating || 0) < 5).length,
    1: reviews.filter(r => (r.rating || 0) < 3).length,
  };

  const channelStats = reviews.reduce((acc, review) => {
    const channel = review.channel || 'Unknown';
    acc[channel] = (acc[channel] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const stats = [
    {
      label: 'Total Reviews',
      value: totalReviews.toString(),
      icon: Users,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      label: 'Average Rating',
      value: averageRating.toFixed(1),
      icon: Star,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
    },
    {
      label: 'Properties',
      value: uniqueProperties.toString(),
      icon: Building2,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      label: 'Website Reviews',
      value: websiteReviews.toString(),
      icon: TrendingUp,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full ${stat.bg}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Rating Distribution */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Rating Distribution</h3>
          <div className="space-y-3">
            {Object.entries(ratingDistribution).reverse().map(([rating, count]) => {
              const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
              return (
                <div key={rating} className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1 w-12">
                    <span className="text-sm font-medium">{rating}</span>
                    <Star className="h-3 w-3 fill-current text-yellow-500" />
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-8">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Channel Performance */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Reviews by Channel</h3>
          <div className="space-y-3">
            {Object.entries(channelStats).map(([channel, count]) => {
              const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
              return (
                <div key={channel} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 flex-1">
                    <span className="text-sm font-medium text-gray-900 w-24">{channel}</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 ml-3">
                    <span className="font-medium">{count}</span> ({percentage.toFixed(0)}%)
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Review Status */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Review Management Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <div className="text-2xl font-bold text-yellow-800">
              {totalReviews - approvedReviews}
            </div>
            <div className="text-sm text-yellow-600 font-medium">Pending Review</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-800">{approvedReviews}</div>
            <div className="text-sm text-green-600 font-medium">Approved</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-800">{websiteReviews}</div>
            <div className="text-sm text-blue-600 font-medium">Live on Website</div>
          </div>
        </div>
      </div>
    </div>
  );
};