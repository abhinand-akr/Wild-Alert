import { useState, useEffect } from 'react';
import API from '../../api/axios';
import { History, Video, AlertTriangle, ShieldCheck, MapPin } from 'lucide-react';

export const UploadHistory = () => {
  const [detections, setDetections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const { data } = await API.get('/detections/history');
        setDetections(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <History className="w-6 h-6 text-cyan-400" />
          <span>Global Video Upload History</span>
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Complete log of user-submitted video recordings and AI detection classifications.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        {loading ? (
          <p className="p-8 text-slate-400 text-center">Loading detection logs...</p>
        ) : detections.length === 0 ? (
          <p className="p-8 text-slate-500 text-center">No video detections recorded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-800/80 text-xs uppercase font-semibold text-slate-400 border-b border-slate-700">
                <tr>
                  <th className="px-6 py-4">Submitted By</th>
                  <th className="px-6 py-4">Region</th>
                  <th className="px-6 py-4">Detection Result</th>
                  <th className="px-6 py-4">Timestamp</th>
                  <th className="px-6 py-4 text-right">Video Media</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {detections.map((d) => (
                  <tr key={d._id} className="hover:bg-slate-800/40 transition">
                    <td className="px-6 py-4 font-semibold text-white">
                      {d.userName || 'Citizen'}
                    </td>
                    <td className="px-6 py-4">
                      <span className="flex items-center space-x-1 text-slate-300">
                        <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{d.city}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                          d.isDangerous
                            ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        }`}
                      >
                        {d.isDangerous ? <AlertTriangle className="w-3.5 h-3.5" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                        <span>{d.result}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-400">
                      {new Date(d.timestamp || d.createdAt).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <a
                        href={d.videoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-1 text-xs font-medium text-cyan-400 hover:underline bg-cyan-950/40 border border-cyan-800/50 px-3 py-1.5 rounded-lg"
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span>Open Stream</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
