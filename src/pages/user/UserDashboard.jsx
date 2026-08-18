import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import API from '../../api/axios';
import { Link } from 'react-router-dom';
import { Upload, Bot, PhoneCall, Bell, ShieldCheck, AlertCircle, Video, ArrowRight } from 'lucide-react';

export const UserDashboard = () => {
  const { user } = useContext(AuthContext);
  const [recentDetections, setRecentDetections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetections = async () => {
      try {
        const { data } = await API.get('/detections/history');
        setRecentDetections(data.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetections();
  }, []);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-900/60 to-slate-900 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-500/30">
            Region: {user?.city}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-3">
            Welcome back, {user?.name}! 👋
          </h1>
          <p className="text-slate-400 text-sm mt-1 max-w-2xl">
            Monitor real-time wildlife detections in your area, request emergency aid, or consult our Alert AI Assistant for safe wildlife coexistence.
          </p>
        </div>
        <Link
          to="/upload"
          className="flex items-center space-x-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-emerald-600/20 transition flex-shrink-0"
        >
          <Upload className="w-5 h-5" />
          <span>Upload Video</span>
        </Link>
      </div>

      {/* Quick Action Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          to="/upload"
          className="bg-slate-800/60 border border-slate-700/60 hover:border-emerald-500/50 p-5 rounded-2xl transition group"
        >
          <div className="w-12 h-12 bg-emerald-600/20 text-emerald-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
            <Upload className="w-6 h-6" />
          </div>
          <h3 className="font-semibold text-white group-hover:text-emerald-400 transition">Scan & Detect</h3>
          <p className="text-xs text-slate-400 mt-1">Upload video feeds to identify dangerous wildlife species.</p>
        </Link>

        <Link
          to="/ai-chat"
          className="bg-slate-800/60 border border-slate-700/60 hover:border-cyan-500/50 p-5 rounded-2xl transition group"
        >
          <div className="w-12 h-12 bg-cyan-600/20 text-cyan-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
            <Bot className="w-6 h-6" />
          </div>
          <h3 className="font-semibold text-white group-hover:text-cyan-400 transition">Alert AI Assistant</h3>
          <p className="text-xs text-slate-400 mt-1">Instant AI answers on wildlife encounters & precautions.</p>
        </Link>

        <Link
          to="/emergency"
          className="bg-slate-800/60 border border-slate-700/60 hover:border-red-500/50 p-5 rounded-2xl transition group"
        >
          <div className="w-12 h-12 bg-red-600/20 text-red-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
            <PhoneCall className="w-6 h-6" />
          </div>
          <h3 className="font-semibold text-white group-hover:text-red-400 transition">Emergency Contacts</h3>
          <p className="text-xs text-slate-400 mt-1">Direct hotlines to Forest Dept & Rescue Teams in {user?.city}.</p>
        </Link>

        <Link
          to="/notifications"
          className="bg-slate-800/60 border border-slate-700/60 hover:border-yellow-500/50 p-5 rounded-2xl transition group"
        >
          <div className="w-12 h-12 bg-yellow-600/20 text-yellow-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
            <Bell className="w-6 h-6" />
          </div>
          <h3 className="font-semibold text-white group-hover:text-yellow-400 transition">City Alert Feed</h3>
          <p className="text-xs text-slate-400 mt-1">View official broadcast announcements & emergency logs.</p>
        </Link>
      </div>

      {/* Recent Detections List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <Video className="w-5 h-5 text-emerald-400" />
            <span>My Recent Video Detections</span>
          </h2>
          <Link to="/upload" className="text-xs text-emerald-400 hover:underline flex items-center space-x-1">
            <span>New Upload</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {loading ? (
          <p className="text-slate-400 text-sm py-4">Loading detection history...</p>
        ) : recentDetections.length === 0 ? (
          <div className="text-center py-8 bg-slate-800/30 rounded-xl border border-dashed border-slate-700">
            <ShieldCheck className="w-10 h-10 text-slate-500 mx-auto mb-2" />
            <p className="text-slate-400 text-sm">No videos submitted yet.</p>
            <Link to="/upload" className="inline-block mt-3 text-xs bg-emerald-600 text-white px-3 py-1.5 rounded-lg hover:bg-emerald-500 transition">
              Process First Video
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentDetections.map((item) => (
              <div
                key={item._id}
                className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2.5 rounded-lg ${item.isDangerous ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                    {item.isDangerous ? <AlertCircle className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{item.result}</h4>
                    <p className="text-xs text-slate-400">
                      {new Date(item.timestamp || item.createdAt).toLocaleString()} • {item.city}
                    </p>
                  </div>
                </div>
                <a
                  href={item.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-medium text-cyan-400 hover:underline bg-cyan-950/40 border border-cyan-800/50 px-3 py-1.5 rounded-lg"
                >
                  Watch Video
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
