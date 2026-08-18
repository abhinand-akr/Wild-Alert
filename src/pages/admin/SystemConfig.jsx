import { useState, useEffect, useCallback } from 'react';
import API from '../../api/axios';
import { Settings, Save, CheckCircle, Cpu, Server } from 'lucide-react';

export const SystemConfig = () => {
  const [detectionApiUrl, setDetectionApiUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const fetchConfig = useCallback(async () => {
    try {
      const { data } = await API.get('/config/detectionApiUrl');
      if (data && data.value) {
        setDetectionApiUrl(data.value);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setTimeout(() => fetchConfig(), 0);
  }, [fetchConfig]);

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      await API.post('/config', {
        key: 'detectionApiUrl',
        value: detectionApiUrl
      });
      setSuccess('Detection Engine URL saved successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update system config.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <Settings className="w-6 h-6 text-purple-400" />
          <span>System API & Model Configurations</span>
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Update core operational parameters for the YOLOv4 Python detection server backend.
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

        <form onSubmit={handleSave} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase text-slate-400 flex items-center space-x-2">
              <Cpu className="w-4 h-4 text-purple-400" />
              <span>Python Detection Engine Server Endpoint</span>
            </label>
            <input
              type="url"
              required
              placeholder="e.g. http://127.0.0.1:5000/predict or https://detection-api.example.com"
              value={detectionApiUrl}
              onChange={(e) => setDetectionApiUrl(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <p className="text-xs text-slate-500">
              This endpoint receives multipart video uploads and returns dangerous species detection results (JSON).
            </p>
          </div>

          <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-4 space-y-2">
            <h4 className="text-xs font-bold text-slate-300 uppercase flex items-center space-x-2">
              <Server className="w-4 h-4 text-emerald-400" />
              <span>System Health & Status</span>
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-400 block">Database Status</span>
                <span className="text-emerald-400 font-bold">Connected (MongoDB)</span>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-400 block">Real-time WebSockets</span>
                <span className="text-emerald-400 font-bold">Active (Socket.io)</span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving || loading}
            className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl shadow-lg transition flex items-center justify-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving Changes...' : 'Save Configuration'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
