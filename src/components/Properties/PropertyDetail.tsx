import React from 'react';
import { ArrowLeft, MapPin, Star, Wifi, Car, Coffee, Users } from 'lucide-react';
import { Review } from '../../types/review';

interface PropertyDetailProps {
  listingName: string;
  reviews: Review[];
  onBack: () => void;
}

export const PropertyDetail: React.FC<PropertyDetailProps> = ({ listingName, reviews, onBack }) => {
  const websiteReviews = reviews.filter(r => r.displayOnWebsite);
  const averageRating = websiteReviews.length > 0 
    ? websiteReviews.reduce((sum, review) => {
        const rating = review.reviewCategory.length > 0
          ? review.reviewCategory.reduce((catSum, cat) => catSum + cat.rating, 0) / review.reviewCategory.length
          : review.rating || 0;
        return sum + rating;
      }, 0) / websiteReviews.length
    : 0;

  const getPropertyImage = (name: string, index = 0) => {
    const seed = name.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
    const imageId = ((seed + index) % 20) + 1;
    return `https://images.pexels.com/photos/323${imageId.toString().padStart(3, '0')}/pexels-photo-323${imageId.toString().padStart(3, '0')}.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      month: 'long',
      year: 'numeric'
    });
  };

  const propertyInfo = {
    bedrooms: listingName.includes('2B') ? 2 : listingName.includes('1B') ? 1 : 0,
    bathrooms: 1,
    guests: listingName.includes('2B') ? 4 : listingName.includes('1B') ? 2 : 1,
    area: listingName.includes('2B') ? '85 m²' : listingName.includes('1B') ? '55 m²' : '35 m²',
  };

  const amenities = [
    { icon: Wifi, label: 'Free WiFi' },
    { icon: Car, label: 'Parking' },
    { icon: Coffee, label: 'Kitchen' },
    { icon: Users, label: `${propertyInfo.guests} guests` },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{listingName}</h1>
            <div className="flex items-center space-x-2 text-gray-600">
              <MapPin className="h-4 w-4" />
              <span>London, UK</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Property Images */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          <div className="aspect-video rounded-lg overflow-hidden">
            <img
              src={getPropertyImage(listingName, 0)}
              alt={listingName}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map(index => (
              <div key={index} className="aspect-square rounded-lg overflow-hidden">
                <img
                  src={getPropertyImage(listingName, index)}
                  alt={`${listingName} ${index}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Property Information */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Property Overview</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-semibold text-gray-900">{propertyInfo.bedrooms}</div>
                  <div className="text-sm text-gray-600">Bedrooms</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-semibold text-gray-900">{propertyInfo.bathrooms}</div>
                  <div className="text-sm text-gray-600">Bathrooms</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-semibold text-gray-900">{propertyInfo.guests}</div>
                  <div className="text-sm text-gray-600">Guests</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-semibold text-gray-900">{propertyInfo.area}</div>
                  <div className="text-sm text-gray-600">Area</div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                {amenities.map((amenity, index) => {
                  const Icon = amenity.icon;
                  return (
                    <div key={index} className="flex items-center space-x-2 text-gray-700">
                      <Icon className="h-5 w-5" />
                      <span>{amenity.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Guest Reviews Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Guest Reviews</h2>
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 fill-current text-yellow-500" />
                  <span className="font-semibold text-gray-900">{averageRating.toFixed(1)}</span>
                  <span className="text-gray-600">({websiteReviews.length} reviews)</span>
                </div>
              </div>

              {websiteReviews.length > 0 ? (
                <div className="space-y-6">
                  {websiteReviews.map(review => {
                    const reviewRating = review.reviewCategory.length > 0
                      ? review.reviewCategory.reduce((sum, cat) => sum + cat.rating, 0) / review.reviewCategory.length
                      : review.rating || 0;

                    return (
                      <div key={review.id} className="border-b border-gray-100 pb-6 last:border-0">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                            <span className="text-white font-semibold">
                              {review.guestName.charAt(0)}
                            </span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <h3 className="font-semibold text-gray-900">{review.guestName}</h3>
                                <div className="text-sm text-gray-600">
                                  {formatDate(review.submittedAt)}
                                </div>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Star className="h-4 w-4 fill-current text-yellow-500" />
                                <span className="font-medium">{reviewRating.toFixed(1)}</span>
                              </div>
                            </div>
                            <p className="text-gray-700 leading-relaxed">{review.publicReview}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-2">
                    <Star className="h-12 w-12 mx-auto" />
                  </div>
                  <h3 className="font-medium text-gray-900 mb-1">No reviews yet</h3>
                  <p className="text-gray-600">Reviews will appear here once approved by management.</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="text-center mb-4">
                <div className="text-3xl font-bold text-gray-900">£150</div>
                <div className="text-gray-600">per night</div>
              </div>
              <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Book Now
              </button>
            </div>

            {/* Contact */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Contact Host</h3>
              <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};