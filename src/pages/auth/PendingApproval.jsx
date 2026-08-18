import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Clock, LogOut, RefreshCw } from 'lucide-react';

export const PendingApproval = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center px-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center shadow-xl">
        <div className="inline-flex items-center justify-center p-4 bg-yellow-500/10 text-yellow-400 rounded-full border border-yellow-500/30 mb-6 animate-pulse">
          <Clock className="w-12 h-12" />
        </div>

        <h2 className="text-2xl font-bold text-white mb-2">Account Approval Pending</h2>
        <p className="text-slate-400 text-sm mb-6">
          Hello <span className="font-semibold text-slate-200">{user?.name}</span>, your registration details for region <span className="font-semibold text-emerald-400">{user?.city}</span> have been submitted successfully.
        </p>

        <div className="bg-slate-800/60 rounded-xl p-4 text-left border border-slate-700/50 mb-6 text-xs text-slate-300 space-y-2">
          <div className="flex items-center justify-between">
            <span>Status:</span>
            <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-300 font-semibold rounded-full uppercase">
              Pending Admin Approval
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>Registered Email:</span>
            <span className="font-medium text-white">{user?.email}</span>
          </div>
        </div>

        <p className="text-xs text-slate-500 mb-6">
          An Administrator is reviewing your request. Please check back later or refresh your session once approved.
        </p>

        <div className="flex space-x-3">
          <button
            onClick={() => window.location.reload()}
            className="flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Check Status</span>
          </button>
          <button
            onClick={logout}
            className="flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 bg-red-600/20 hover:bg-red-600/30 text-red-400 text-sm font-medium rounded-lg transition border border-red-500/30"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
};
