import { useState } from 'react';
import API from '../../api/axios';
import { Bell, CheckCircle, MapPin, Radio } from 'lucide-react';

export const SendNotifications = () => {
  const [formData, setFormData] = useState({
    title: 'WILDLIFE EMERGENCY ALERT',
    message: '',
    targetCity: 'All',
    isBroadcast: true
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await API.post('/notifications/broadcast', formData);
      setSuccess('Emergency notification dispatched successfully!');
      setFormData({
        title: 'WILDLIFE EMERGENCY ALERT',
        message: '',
        targetCity: 'All',
        isBroadcast: true
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to dispatch notification.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <Bell className="w-6 h-6 text-red-400" />
          <span>Dispatch Regional Alert Notification</span>
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Broadcast emergency warnings or city-specific advisory messages directly to user devices.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
        {success && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl text-sm flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span>{success}</span>
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
              Alert Headline / Title
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
              Target Audience / City Room
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {['All', 'Kannur', 'Iritty', 'Aralam', 'Mattannur'].map((ct) => (
                <button
                  type="button"
                  key={ct}
                  onClick={() =>
                    setFormData({
                      ...formData,
                      targetCity: ct,
                      isBroadcast: ct === 'All'
                    })
                  }
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold transition flex items-center justify-center space-x-1 ${
                    formData.targetCity === ct
                      ? 'bg-red-600 border-red-500 text-white shadow-lg'
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                  }`}
                >
                  <MapPin className="w-3 h-3" />
                  <span>{ct}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
              Detailed Alert Message
            </label>
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="e.g. Wild Elephant herd sighted near Aralam border. Citizens are strictly advised to remain indoors."
              className="w-full bg-slate-800/80 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-lg transition flex items-center justify-center space-x-2"
          >
            <Radio className="w-4 h-4" />
            <span>{loading ? 'Dispatching Alert...' : 'Broadcast Emergency Alert Now'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
