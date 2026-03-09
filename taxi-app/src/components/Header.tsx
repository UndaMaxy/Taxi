'use client';

interface HeaderProps {
  user?: {
    name: string;
    email: string;
    avatar: string;
  } | null;
  onLogout?: () => void;
  onAuthClick?: () => void;
}

export default function Header({ user, onLogout, onAuthClick }: HeaderProps) {
  return (
    <header className="w-full bg-white shadow-sm fixed top-0 left-0 z-20 border-b border-gray-100">
      <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-6">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-xl">T</span>
          </div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-600">
            TaxiRide
          </span>
        </div>

        <nav className="flex items-center gap-6 min-w-0">
          <a href="#features" className="text-gray-700 hover:text-purple-600 font-semibold transition hidden sm:block">
            Features
          </a>
          <a href="#how-it-works" className="text-gray-700 hover:text-purple-600 font-semibold transition hidden sm:block">
            How It Works
          </a>

          {user ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white flex items-center justify-center font-bold">
                {user.avatar}
              </div>
              <div className="hidden md:block leading-tight">
                <p className="text-sm font-semibold text-gray-800 truncate max-w-40">{user.name}</p>
                <p className="text-xs text-gray-500 truncate max-w-40">{user.email}</p>
              </div>
              <button
                onClick={onLogout}
                className="text-sm text-gray-600 hover:text-gray-900 font-semibold transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={onAuthClick}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-5 py-2 rounded-lg hover:shadow-lg font-semibold transition"
            >
              Login / Sign Up
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
