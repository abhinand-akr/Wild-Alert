import { useContext } from 'react';
import { SocketContext } from '../context/SocketContext';
import { AlertTriangle, X } from 'lucide-react';

export const AlertBanner = () => {
  const { alerts, clearAlerts } = useContext(SocketContext);

  if (alerts.length === 0) return null;

  const latestAlert = alerts[0];

  return (
    <div className="bg-red-600 text-white px-4 py-3 shadow-lg flex items-center justify-between animate-pulse sticky top-0 z-50">
      <div className="flex items-center space-x-3">
        <AlertTriangle className="w-6 h-6 text-yellow-300 flex-shrink-0" />
        <div>
          <h4 className="font-bold text-sm md:text-base">{latestAlert.title}</h4>
          <p className="text-xs md:text-sm">{latestAlert.content}</p>
        </div>
      </div>
      <button
        onClick={clearAlerts}
        className="p-1 hover:bg-red-700 rounded transition"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
};
