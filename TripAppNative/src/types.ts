export type TravelMode = 'car' | 'bike' | 'bus' | 'train' | 'plane';

export interface Trip {
  id: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  distance: string;
  mode: TravelMode;
  status: 'ongoing' | 'completed';
  image: any; 
  budgetTotal: number;
  budgetSpent: number;
  friends: Friend[];
}

export interface Friend {
  id: string;
  name: string;
  avatar: any;
  statusText?: string;
  borrowed?: number;
  lent?: number;
}

export interface Expense {
  id: string;
  title: string;
  paidBy: string;
  amount: number;
  yourShare: number;
  type: 'borrowed' | 'lent' | 'none';
  category: 'restaurant' | 'flight' | 'cocktails' | 'bus' | 'activity';
}

export interface ItineraryItem {
  id: string;
  title: string;
  rating: string;
  reviews: string;
  entryFee: string;
  image: any;
}
