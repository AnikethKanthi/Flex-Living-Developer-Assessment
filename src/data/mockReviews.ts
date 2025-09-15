import { Review } from '../types/review';

export const mockReviews: Review[] = [
  {
    id: 7453,
    type: "guest-to-host",
    status: "published",
    rating: 9.5,
    publicReview: "Amazing stay! The property was exactly as described and the location was perfect. Shane was an excellent host and very responsive to all our questions.",
    reviewCategory: [
      { category: "cleanliness", rating: 10 },
      { category: "communication", rating: 10 },
      { category: "respect_house_rules", rating: 10 },
      { category: "location", rating: 9 },
      { category: "value", rating: 9 }
    ],
    submittedAt: "2024-01-15 14:30:22",
    guestName: "Sarah Johnson",
    listingName: "2B N1 A - 29 Shoreditch Heights",
    channel: "Airbnb",
    approved: true,
    displayOnWebsite: true
  },
  {
    id: 7454,
    type: "guest-to-host",
    status: "published",
    rating: 8.8,
    publicReview: "Great location in the heart of Shoreditch. The apartment was clean and well-equipped. Only minor issue was the WiFi speed, but overall a fantastic experience.",
    reviewCategory: [
      { category: "cleanliness", rating: 9 },
      { category: "communication", rating: 9 },
      { category: "respect_house_rules", rating: 10 },
      { category: "location", rating: 10 },
      { category: "value", rating: 8 }
    ],
    submittedAt: "2024-01-12 11:15:33",
    guestName: "Mike Chen",
    listingName: "2B N1 A - 29 Shoreditch Heights",
    channel: "Airbnb",
    approved: true,
    displayOnWebsite: true
  },
  {
    id: 7455,
    type: "guest-to-host",
    status: "published",
    rating: 7.2,
    publicReview: "The property itself was nice but there were some issues with noise from neighboring units. The host was helpful in addressing concerns.",
    reviewCategory: [
      { category: "cleanliness", rating: 8 },
      { category: "communication", rating: 9 },
      { category: "respect_house_rules", rating: 8 },
      { category: "location", rating: 7 },
      { category: "value", rating: 6 }
    ],
    submittedAt: "2024-01-10 16:45:12",
    guestName: "Emma Thompson",
    listingName: "2B N1 A - 29 Shoreditch Heights",
    channel: "Booking.com",
    approved: false,
    displayOnWebsite: false
  },
  {
    id: 7456,
    type: "guest-to-host",
    status: "published",
    rating: 9.8,
    publicReview: "Absolutely perfect! The property exceeded our expectations in every way. Highly recommend for anyone visiting London.",
    reviewCategory: [
      { category: "cleanliness", rating: 10 },
      { category: "communication", rating: 10 },
      { category: "respect_house_rules", rating: 10 },
      { category: "location", rating: 10 },
      { category: "value", rating: 9 }
    ],
    submittedAt: "2024-01-08 09:20:45",
    guestName: "David Rodriguez",
    listingName: "1B S2 B - 42 Canary Wharf",
    channel: "Airbnb",
    approved: true,
    displayOnWebsite: true
  },
  {
    id: 7457,
    type: "guest-to-host",
    status: "published",
    rating: 8.5,
    publicReview: "Beautiful modern apartment with stunning views. The amenities were top-notch and the host was very accommodating.",
    reviewCategory: [
      { category: "cleanliness", rating: 9 },
      { category: "communication", rating: 8 },
      { category: "respect_house_rules", rating: 9 },
      { category: "location", rating: 9 },
      { category: "value", rating: 8 }
    ],
    submittedAt: "2024-01-05 13:55:18",
    guestName: "Lisa Wang",
    listingName: "1B S2 B - 42 Canary Wharf",
    channel: "Booking.com",
    approved: true,
    displayOnWebsite: true
  },
  {
    id: 7458,
    type: "guest-to-host",
    status: "published",
    rating: 6.8,
    publicReview: "The apartment was okay but felt a bit dated. Location was convenient but the building had some maintenance issues.",
    reviewCategory: [
      { category: "cleanliness", rating: 7 },
      { category: "communication", rating: 8 },
      { category: "respect_house_rules", rating: 7 },
      { category: "location", rating: 8 },
      { category: "value", rating: 6 }
    ],
    submittedAt: "2024-01-03 18:30:27",
    guestName: "Robert Brown",
    listingName: "Studio W1 C - 15 Fitzrovia Square",
    channel: "Airbnb",
    approved: false,
    displayOnWebsite: false
  },
  {
    id: 7459,
    type: "guest-to-host",
    status: "published",
    rating: 9.2,
    publicReview: "Wonderful stay in a prime location. The studio was compact but well-designed with everything we needed. Great value for money!",
    reviewCategory: [
      { category: "cleanliness", rating: 9 },
      { category: "communication", rating: 9 },
      { category: "respect_house_rules", rating: 10 },
      { category: "location", rating: 10 },
      { category: "value", rating: 9 }
    ],
    submittedAt: "2024-01-01 12:15:55",
    guestName: "Anna Schmidt",
    listingName: "Studio W1 C - 15 Fitzrovia Square",
    channel: "Airbnb",
    approved: true,
    displayOnWebsite: true
  }
];