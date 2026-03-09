export interface Ride {
  id: string;
  pickup: string;
  dropoff: string;
  passengerName: string;
  status: 'pending' | 'accepted' | 'completed';
  riderId?: string;
}

export interface Rider {
  id: string;
  name: string;
  available: boolean;
}