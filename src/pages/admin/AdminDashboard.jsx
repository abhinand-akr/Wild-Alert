import { useState, useEffect } from 'react';
import API from '../../api/axios';
import { Link } from 'react-router-dom';
import { Users, AlertTriangle, ShieldCheck, History, Settings } from 'lucide-react';

export const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    pendingUsers: 0,
    totalDetections: 0,
    dangerousDetections: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [usersRes, detectionsRes] = await Promise.all([
          API.get('/users'),
          API.get('/detections/history')
        ]);

        const users = usersRes.data;
        const detections = detectionsRes.data;

        setStats({
          totalUsers: users.length,
          pendingUsers: users.filter((u) => u.status === 'pending').length,
          totalDetections: detections.length,
          dangerousDetections: detections.filter((d) => d.isDangerous).length
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">System Admin Control Center</h1>
          <p className="text-slate-400 text-sm mt-1">
            Overview of user registrations, wildlife threat detection history, and regional emergency services.
          </p>
        </div>
        <Link
          to="/admin/notifications"
          className="flex items-center space-x-2 px-4 py-2.5 bg-red-600 hover:bg-red-500 text-white font-semibold text-sm rounded-xl shadow-lg transition"
        >
          <AlertTriangle className="w-4 h-4" />
          <span>Dispatch Emergency Alert</span>
        </Link>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-400">Total Users</span>
            <Users className="w-6 h-6 text-emerald-400" />
          </div>
          <p className="text-3xl font-extrabold text-white mt-3">{loading ? '...' : stats.totalUsers}</p>
          <p className="text-xs text-slate-500 mt-1">Registered across all cities</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-yellow-400">Pending Approvals</span>
            <ShieldCheck className="w-6 h-6 text-yellow-400" />
          </div>
          <p className="text-3xl font-extrabold text-white mt-3">{loading ? '...' : stats.pendingUsers}</p>
          <Link to="/admin/users" className="text-xs text-yellow-400 hover:underline mt-1 inline-block">
            Review pending users →
          </Link>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-400">Total Uploads</span>
            <History className="w-6 h-6 text-cyan-400" />
          </div>
          <p className="text-3xl font-extrabold text-white mt-3">{loading ? '...' : stats.totalDetections}</p>
          <p className="text-xs text-slate-500 mt-1">Videos processed by model</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-red-400">Dangerous Sightings</span>
            <AlertTriangle className="w-6 h-6 text-red-400" />
          </div>
          <p className="text-3xl font-extrabold text-white mt-3">{loading ? '...' : stats.dangerousDetections}</p>
          <p className="text-xs text-slate-500 mt-1">Threat alerts triggered</p>
        </div>
      </div>

      {/* Admin Action Shortcuts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/admin/users"
          className="bg-slate-900 border border-slate-800 hover:border-emerald-500/50 p-6 rounded-2xl shadow-xl transition group"
        >
          <Users className="w-8 h-8 text-emerald-400 mb-3 group-hover:scale-110 transition" />
          <h3 className="text-lg font-bold text-white group-hover:text-emerald-400">User Management</h3>
          <p className="text-xs text-slate-400 mt-1">Approve, reject, or remove citizen accounts.</p>
        </Link>

        <Link
          to="/admin/uploads"
          className="bg-slate-900 border border-slate-800 hover:border-cyan-500/50 p-6 rounded-2xl shadow-xl transition group"
        >
          <History className="w-8 h-8 text-cyan-400 mb-3 group-hover:scale-110 transition" />
          <h3 className="text-lg font-bold text-white group-hover:text-cyan-400">Detection History</h3>
          <p className="text-xs text-slate-400 mt-1">Inspect all submitted video logs and AI species results.</p>
        </Link>

        <Link
          to="/admin/config"
          className="bg-slate-900 border border-slate-800 hover:border-purple-500/50 p-6 rounded-2xl shadow-xl transition group"
        >
          <Settings className="w-8 h-8 text-purple-400 mb-3 group-hover:scale-110 transition" />
          <h3 className="text-lg font-bold text-white group-hover:text-purple-400">System API Endpoint</h3>
          <p className="text-xs text-slate-400 mt-1">Configure Flask / FastAPI detection engine URL.</p>
        </Link>
      </div>
    </div>
  );
};
