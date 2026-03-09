import { useState } from 'react';

interface RideRequestFormProps {
  onRequestRide: (pickup: string, dropoff: string, passengerName: string) => void;
}

export default function RideRequestForm({ onRequestRide }: RideRequestFormProps) {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [passengerName, setPassengerName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pickup && dropoff && passengerName) {
      onRequestRide(pickup, dropoff, passengerName);
      setPickup('');
      setDropoff('');
      setPassengerName('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Request a Ride</h2>
      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-2">Passenger Name</label>
        <input
          type="text"
          value={passengerName}
          onChange={(e) => setPassengerName(e.target.value)}
          className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
          placeholder="Enter your name"
          required
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-2">Pickup Location</label>
        <input
          type="text"
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
          className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
          placeholder="Enter pickup location"
          required
        />
      </div>
      <div className="mb-6">
        <label className="block text-gray-700 font-semibold mb-2">Dropoff Location</label>
        <input
          type="text"
          value={dropoff}
          onChange={(e) => setDropoff(e.target.value)}
          className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
          placeholder="Enter dropoff location"
          required
        />
      </div>
      <button type="submit" className="w-full bg-blue-500 text-white px-4 py-3 rounded-lg hover:bg-blue-600 font-semibold text-lg transition">
        Request Ride
      </button>
    </form>
  );
}