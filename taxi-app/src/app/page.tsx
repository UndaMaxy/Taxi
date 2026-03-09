'use client';

import { useState } from 'react';
import LandingPage from '../components/LandingPage';
import RideRequestForm from '../components/RideRequestForm';
import RiderDashboard from '../components/RiderDashboard';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoginModal from '../components/LoginModal';
import { Ride } from '../types';

interface UserSession {
  name: string;
  email: string;
  avatar: string;
}

const SESSION_KEY = 'taxiRideSession';

function readSession(): UserSession | null {
  if (typeof window === 'undefined') return null;

  const rawSession = localStorage.getItem(SESSION_KEY);
  if (!rawSession) return null;

  try {
    const parsed = JSON.parse(rawSession) as UserSession;
    if (parsed?.name && parsed?.email && parsed?.avatar) {
      return parsed;
    }
  } catch {
    localStorage.removeItem(SESSION_KEY);
  }

  return null;
}

export default function Home() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'app'>('landing');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [pendingRides, setPendingRides] = useState<Ride[]>([]);
  const [currentRide, setCurrentRide] = useState<Ride | undefined>();
  const [riderMode, setRiderMode] = useState(false);
  const [session, setSession] = useState<UserSession | null>(() => readSession());

  const handleAuthSuccess = (newSession: UserSession) => {
    setSession(newSession);
    localStorage.setItem(SESSION_KEY, JSON.stringify(newSession));
  };

  const handleLogout = () => {
    setSession(null);
    localStorage.removeItem(SESSION_KEY);
  };

  const handleRequestRide = (pickup: string, dropoff: string, passengerName: string) => {
    const newRide: Ride = {
      id: Date.now().toString(),
      pickup,
      dropoff,
      passengerName,
      status: 'pending',
    };
    setPendingRides((prev) => [...prev, newRide]);
  };

  const handleAcceptRide = (rideId: string) => {
    const ride = pendingRides.find((r) => r.id === rideId);
    if (ride) {
      const sameRouteRides = pendingRides.filter(
        (r) => r.id !== rideId && r.pickup === ride.pickup && r.dropoff === ride.dropoff,
      );

      if (sameRouteRides.length > 0) {
        const additionalRide = sameRouteRides[0];
        setCurrentRide({ ...ride, passengerName: `${ride.passengerName}, ${additionalRide.passengerName}` });
        setPendingRides((prev) => prev.filter((r) => r.id !== rideId && r.id !== additionalRide.id));
      } else {
        setCurrentRide(ride);
        setPendingRides((prev) => prev.filter((r) => r.id !== rideId));
      }
    }
  };

  const handleCompleteRide = () => {
    if (currentRide) {
      setCurrentRide(undefined);
    }
  };

  if (currentPage === 'landing') {
    return (
      <>
        <Header user={session} onLogout={handleLogout} onAuthClick={() => setShowLoginModal(true)} />
        <LandingPage onGetStarted={() => setCurrentPage('app')} />
        <Footer isAuthenticated={Boolean(session)} onAuthClick={() => setShowLoginModal(true)} />
        <LoginModal
          isOpen={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onAuthSuccess={handleAuthSuccess}
        />
      </>
    );
  }

  return (
    <>
      <Header user={session} onLogout={handleLogout} onAuthClick={() => setShowLoginModal(true)} />
      <main className="flex-grow flex flex-col justify-center items-center px-6 py-16 pt-32 bg-gray-50 min-h-screen">
        <div className="w-full max-w-2xl">
          <div className="mb-6 flex justify-between items-center">
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-600">
              Request a Ride
            </h1>
            <button
              onClick={() => setCurrentPage('landing')}
              className="text-gray-600 hover:text-gray-800 font-semibold"
            >
              Back
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="mb-6 flex justify-end">
              <button
                onClick={() => setRiderMode(!riderMode)}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-lg hover:shadow-lg font-semibold transition"
              >
                {riderMode ? 'Passenger Mode' : 'Driver Mode'}
              </button>
            </div>
            {riderMode ? (
              <RiderDashboard
                pendingRides={pendingRides}
                onAcceptRide={handleAcceptRide}
                currentRide={currentRide}
                onCompleteRide={handleCompleteRide}
              />
            ) : (
              <RideRequestForm onRequestRide={handleRequestRide} />
            )}
          </div>
        </div>
      </main>
      <Footer isAuthenticated={Boolean(session)} onAuthClick={() => setShowLoginModal(true)} />
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onAuthSuccess={handleAuthSuccess}
      />
    </>
  );
}

