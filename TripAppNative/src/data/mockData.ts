import { Trip, Expense, ItineraryItem } from '../types';

export const mockTrips: Trip[] = [
  {
    id: '1',
    title: 'Bengaluru',
    location: 'Bengaluru, Karnataka',
    startDate: 'Jan 1',
    endDate: 'Jan 7',
    distance: '531kms',
    mode: 'car',
    status: 'ongoing',
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=500&q=80', // Vidhana Soudha like image
    budgetTotal: 30000,
    budgetSpent: 10000,
    friends: [
      { id: 'f1', name: 'Miss Teri Kunde', avatar: 'https://i.pravatar.cc/100?img=5', lent: 100 },
      { id: 'f2', name: 'Gilberto Terry', avatar: 'https://i.pravatar.cc/100?img=11', statusText: 'Settled on 21 Jan 2025', borrowed: 2500 },
      { id: 'f3', name: 'Manuel Hudson', avatar: 'https://i.pravatar.cc/100?img=12', lent: 600 },
      { id: 'f4', name: 'Kelly Senger', avatar: 'https://i.pravatar.cc/100?img=9', borrowed: 1700 }
    ]
  },
  {
    id: '2',
    title: 'Mumbai',
    location: 'Mumbai, Maharashtra',
    startDate: 'Jan 1',
    endDate: 'Jan 7',
    distance: '531kms',
    mode: 'car',
    status: 'ongoing',
    image: 'https://images.unsplash.com/photo-1570160897040-30430ade2210?w=500&q=80', // Marine Drive / Gateway of India
    budgetTotal: 25000,
    budgetSpent: 12000,
    friends: [
      { id: 'f1', name: 'John Doe', avatar: 'https://i.pravatar.cc/100?img=8' }
    ]
  },
  {
    id: '3',
    title: 'Delhi',
    location: 'Delhi',
    startDate: 'Jan 1',
    endDate: 'Jan 7',
    distance: '531kms',
    mode: 'plane',
    status: 'ongoing',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=500&q=80', // India Gate
    budgetTotal: 40000,
    budgetSpent: 3000,
    friends: []
  },
  {
    id: '4',
    title: 'Vizag',
    location: 'Visakhapatnam, AP',
    startDate: 'Jan 1',
    endDate: 'Jan 7',
    distance: '531kms',
    mode: 'bike',
    status: 'ongoing',
    image: 'https://images.unsplash.com/photo-1544350125-950c4bb67a42?w=500&q=80', // Beach shore Vizag
    budgetTotal: 15000,
    budgetSpent: 8000,
    friends: []
  }
];

export const mockExpenses: Expense[] = [
  { id: 'e1', title: 'Restaurant', category: 'restaurant', paidBy: 'Shyam sundhar paid ₹4500', amount: 4500, yourShare: 1500, type: 'borrowed' },
  { id: 'e2', title: 'Flight tickets', category: 'flight', paidBy: 'Kishore paid ₹1500', amount: 1500, yourShare: 500, type: 'borrowed' },
  { id: 'e3', title: 'Cocktails night', category: 'cocktails', paidBy: 'You paid ₹2000', amount: 2000, yourShare: 500, type: 'lent' },
  { id: 'e4', title: 'Restaurant', category: 'restaurant', paidBy: 'Shyam sundhar paid ₹4500', amount: 4500, yourShare: 1500, type: 'borrowed' },
  { id: 'e5', title: 'Bus tickets', category: 'bus', paidBy: 'Kishore paid ₹1500', amount: 1500, yourShare: 500, type: 'borrowed' },
  { id: 'e6', title: 'Activity', category: 'activity', paidBy: 'You paid ₹1500', amount: 1500, yourShare: 500, type: 'lent' },
];

export const mockItinerary: ItineraryItem[] = [
  { id: 'i1', title: 'Lalbagh Botanical Garden', rating: '4.4', reviews: '164.2K', entryFee: '₹25.00', image: 'https://images.unsplash.com/photo-1599939303373-3d07817eb664?w=400&q=80' },
  { id: 'i2', title: 'Sri Chamarajendra Park', rating: '4.4', reviews: '164.2K', entryFee: 'Free', image: 'https://images.unsplash.com/photo-1549479361-ec8defbc3c08?w=400&q=80' },
  { id: 'i3', title: 'ISKCON Temple', rating: '4.4', reviews: '125.7K', entryFee: 'Free', image: 'https://images.unsplash.com/photo-1590050752117-23a9d7fc2013?w=400&q=80' },
  { id: 'i4', title: 'Bengaluru Palace', rating: '4.4', reviews: '96.1K', entryFee: '₹100/person', image: 'https://images.unsplash.com/photo-1616421950468-b3d46a9a3ba8?w=400&q=80' },
  { id: 'i5', title: 'Vidhana Soudha', rating: '4.8', reviews: '200K', entryFee: 'Free', image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=400&q=80' },
  { id: 'i6', title: 'Bannerghatta National Park', rating: '4.5', reviews: '80K', entryFee: '₹300', image: 'https://images.unsplash.com/photo-1606757643564-9646b9a89d7b?w=400&q=80' },
  { id: 'i7', title: 'Gateway of India', rating: '4.6', reviews: '300K', entryFee: 'Free', image: 'https://images.unsplash.com/photo-1570160897040-30430ade2210?w=400&q=80' },
];
