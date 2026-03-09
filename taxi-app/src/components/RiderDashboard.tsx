import { Ride } from '../types';

interface RiderDashboardProps {
  pendingRides: Ride[];
  onAcceptRide: (rideId: string) => void;
  currentRide?: Ride;
  onCompleteRide: () => void;
}

export default function RiderDashboard({ pendingRides, onAcceptRide, currentRide, onCompleteRide }: RiderDashboardProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Driver Dashboard</h2>
      {currentRide ? (
        <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-green-700">🚗 Current Ride</h3>
          <div className="space-y-3 mb-6">
            <div>
              <p className="text-gray-600 font-semibold">📍 Pickup</p>
              <p className="text-lg text-gray-800">{currentRide.pickup}</p>
            </div>
            <div>
              <p className="text-gray-600 font-semibold">📍 Dropoff</p>
              <p className="text-lg text-gray-800">{currentRide.dropoff}</p>
            </div>
            <div>
              <p className="text-gray-600 font-semibold">👤 Passenger</p>
              <p className="text-lg text-gray-800">{currentRide.passengerName}</p>
            </div>
          </div>
          <button
            onClick={onCompleteRide}
            className="w-full bg-green-500 text-white px-4 py-3 rounded-lg hover:bg-green-600 font-semibold text-lg transition"
          >
            ✓ Complete Ride
          </button>
        </div>
      ) : (
        <div>
          <h3 className="text-xl font-semibold mb-4 text-gray-800">Available Rides</h3>
          {pendingRides.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">⏳ No pending rides</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingRides.map((ride) => (
                <div key={ride.id} className="border-2 border-gray-200 p-4 rounded-lg hover:border-blue-300 transition">
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 font-semibold">📍 Pickup</p>
                    <p className="text-gray-800 font-semibold">{ride.pickup}</p>
                  </div>
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 font-semibold">📍 Dropoff</p>
                    <p className="text-gray-800 font-semibold">{ride.dropoff}</p>
                  </div>
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 font-semibold">👤 Passenger</p>
                    <p className="text-gray-800 font-semibold">{ride.passengerName}</p>
                  </div>
                  <button
                    onClick={() => onAcceptRide(ride.id)}
                    className="w-full bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 font-semibold transition"
                  >
                    Accept Ride
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}