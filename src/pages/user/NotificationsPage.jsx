import { useState, useEffect } from 'react';
import API from '../../api/axios';
import { Bell, AlertTriangle, Info, MapPin } from 'lucide-react';

export const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const { data } = await API.get('/notifications');
        setNotifications(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <Bell className="w-6 h-6 text-yellow-400" />
          <span>Regional Alerts & Broadcasts</span>
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Official wildlife warnings, dangerous animal sighting logs, and forest department advisories.
        </p>
      </div>

      {loading ? (
        <p className="text-slate-400 py-8 text-center">Loading notifications...</p>
      ) : notifications.length === 0 ? (
        <div className="text-center py-12 bg-slate-900 border border-slate-800 rounded-2xl">
          <Bell className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 text-base">No active alerts for your region.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map((n) => (
            <div
              key={n._id}
              className={`bg-slate-900 border rounded-2xl p-6 shadow-xl transition ${
                n.isEmergencyAlert ? 'border-red-500/50 bg-red-950/20' : 'border-slate-800'
              }`}
            >
              <div className="flex items-start space-x-4">
                <div
                  className={`p-3 rounded-xl flex-shrink-0 ${
                    n.isEmergencyAlert ? 'bg-red-600 text-white' : 'bg-slate-800 text-emerald-400'
                  }`}
                >
                  {n.isEmergencyAlert ? <AlertTriangle className="w-6 h-6" /> : <Info className="w-6 h-6" />}
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-white">{n.title}</h3>
                    <span className="text-xs text-slate-400 flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{n.targetCity || 'All Regions'}</span>
                    </span>
                  </div>

                  <p className="text-slate-300 text-sm mt-2 leading-relaxed">{n.content}</p>

                  <span className="inline-block text-xs text-slate-500 mt-4">
                    Posted: {new Date(n.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
