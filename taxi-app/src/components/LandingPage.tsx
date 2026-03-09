'use client';

interface LandingPageProps {
  onGetStarted: () => void;
}

export default function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-slide-in {
          animation: slide-in 0.8s ease-out;
        }
      `}</style>

      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute left-0 top-1/4 w-96 h-96 bg-yellow-300 opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute right-0 top-1/2 w-96 h-96 bg-blue-300 opacity-5 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in relative z-10">
            <div className="inline-block bg-gradient-to-r from-yellow-100 to-orange-100 px-6 py-2 rounded-full mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-600 to-orange-600 font-bold">
                Fast city rides
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight text-gray-900">
              What is TaxiRide?
            </h1>

            <p className="text-xl text-gray-600 mb-6 leading-relaxed max-w-xl">
              TaxiRide is a simple ride-booking platform where passengers can request a ride and drivers can accept and complete trips in real time.
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl">
              It is built for quick booking, route clarity, and a clean experience for both passenger and driver roles.
            </p>

            <div className="flex gap-6 mb-8">
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg transition transform hover:scale-105"
              >
                Explore Ride Console
              </button>
            </div>
          </div>

          <div className="relative h-96 md:h-full min-h-96">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute right-0 top-1/4 w-32 h-48 bg-gradient-to-b from-blue-200 to-blue-100 rounded-lg shadow-lg"></div>
              <div className="absolute right-20 top-0 w-24 h-56 bg-gradient-to-b from-blue-100 to-blue-50 rounded-lg shadow-lg"></div>

              <div className="animate-float relative z-20">
                <div className="w-48 h-32 bg-gradient-to-b from-yellow-400 to-yellow-500 rounded-3xl shadow-2xl relative">
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-4 py-1 rounded font-bold">TAXI</div>
                  <div className="absolute top-12 left-6 w-12 h-8 bg-gradient-to-br from-blue-300 to-blue-200 rounded-lg"></div>
                  <div className="absolute top-12 right-6 w-12 h-8 bg-gradient-to-br from-blue-300 to-blue-200 rounded-lg"></div>
                  <div className="absolute bottom-4 left-4 w-4 h-4 bg-white rounded-full shadow-lg"></div>
                  <div className="absolute bottom-4 right-4 w-4 h-4 bg-white rounded-full shadow-lg"></div>
                  <div className="absolute -bottom-6 left-8 w-8 h-8 bg-gray-900 rounded-full shadow-lg"></div>
                  <div className="absolute -bottom-6 right-8 w-8 h-8 bg-gray-900 rounded-full shadow-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            Why use
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-600"> TaxiRide?</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Quick matching', desc: 'Passengers and drivers connect in a few clicks.' },
              { title: 'Clear routes', desc: 'Pickup and dropoff points are easy to track.' },
              { title: 'Simple workflow', desc: 'Request, accept, and complete rides without confusion.' },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition border border-gray-100">
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 text-lg">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full -mr-48 -mt-48"></div>
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <h2 className="text-4xl font-bold text-white mb-10 text-center">How TaxiRide Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-white">
              <p className="font-bold mb-2">1. Passenger requests</p>
              <p>Enter passenger name, pickup, and dropoff details.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-white">
              <p className="font-bold mb-2">2. Driver accepts</p>
              <p>Driver mode shows pending rides and accepts one trip.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-white">
              <p className="font-bold mb-2">3. Ride completes</p>
              <p>The current trip is finished and the dashboard resets.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
