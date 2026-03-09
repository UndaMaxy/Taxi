interface FooterProps {
  isAuthenticated?: boolean;
  onAuthClick?: () => void;
}

export default function Footer({ isAuthenticated, onAuthClick }: FooterProps) {
  return (
    <footer className="w-full bg-gray-900 text-gray-400 border-t border-gray-800">
      <div className="max-w-6xl mx-auto py-12 px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-black">T</span>
              </div>
              <span className="text-lg font-bold text-white">TaxiRide</span>
            </div>
            <p className="text-sm">Your ride, your way. Safe, affordable, and reliable.</p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-white transition">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition">How it works</a></li>
              <li><a href="#" className="hover:text-white transition">Ride flow</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">About</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Account</h4>
            {isAuthenticated ? (
              <p className="text-sm text-green-300 font-semibold">You are signed in.</p>
            ) : (
              <button
                onClick={onAuthClick}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-5 py-2 rounded-lg hover:shadow-lg font-semibold transition"
              >
                Login / Sign Up
              </button>
            )}
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>Copyright {new Date().getFullYear()} TaxiRide. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
