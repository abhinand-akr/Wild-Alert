import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ShieldAlert, LogOut, Bell } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-slate-800/80 backdrop-blur-md border-b border-slate-700 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="p-2 bg-emerald-600 rounded-lg group-hover:bg-emerald-500 transition">
            <ShieldAlert className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Wild Alert
            </span>
            <span className="hidden sm:inline-block ml-2 text-xs text-slate-400 font-medium px-2 py-0.5 bg-slate-700 rounded-full">
              {user?.role === 'admin' ? 'Admin Portal' : user?.city || 'Species Monitor'}
            </span>
          </div>
        </Link>

        {user && (
          <div className="flex items-center space-x-4">
            <Link
              to="/notifications"
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition relative"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
            </Link>

            <Link
              to="/profile"
              className="flex items-center space-x-2 text-slate-300 hover:text-white p-1.5 hover:bg-slate-700 rounded-lg transition"
            >
              <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-white text-sm">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <span className="hidden md:inline font-medium text-sm">{user.name}</span>
            </Link>

            <button
              onClick={handleLogout}
              className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition flex items-center space-x-1 text-sm font-medium"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
