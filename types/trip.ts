export interface Weather {
  temperature: string;
  condition: string;
}

export interface BudgetBreakdown {
  hotel: string;
  food: string;
  transport: string;
  shopping: string;
  emergency: string;
}

export interface Hotel {
  name: string;
  price: string;
  rating: string;
}
export interface Activity {
  time: string;
  title: string;
  completed?: boolean;
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: Activity[];
}

export interface TransportSuggestion {
  mode: string;
  details: string;
  estimatedCost: string;
}

export interface TripPreferences {
  travelStyle?: string;
  interests?: string[];
  hotelPreference?: string;
  foodPreference?: string;
}

export interface StructuredTrip {
  overview: string;
  bestTime: string;
  weather: Weather;
  budgetBreakdown: BudgetBreakdown;
  packing: string[];
  hotels: Hotel[];
  itinerary: ItineraryDay[];
  transport?: TransportSuggestion[];
}
