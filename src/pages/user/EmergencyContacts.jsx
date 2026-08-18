import { useState, useEffect, useContext, useCallback } from 'react';
import API from '../../api/axios';
import { AuthContext } from '../../context/AuthContext';
import { PhoneCall, MapPin, Phone } from 'lucide-react';

export const EmergencyContacts = () => {
  const { user } = useContext(AuthContext);
  const [contacts, setContacts] = useState([]);
  const [selectedCity, setSelectedCity] = useState(user?.city || 'Kannur');
  const [loading, setLoading] = useState(true);

  const fetchContacts = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await API.get(`/emergency?city=${selectedCity}`);
      setContacts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [selectedCity]);

  useEffect(() => {
    setTimeout(() => fetchContacts(), 0);
  }, [fetchContacts]);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
            <PhoneCall className="w-6 h-6 text-red-400" />
            <span>Regional Emergency Contacts</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Direct emergency hotlines for Forest Officers, Rapid Response Teams, and local authorities.
          </p>
        </div>

        {/* City Filter */}
        <div className="flex items-center space-x-2 bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5">
          <MapPin className="w-4 h-4 text-emerald-400" />
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="bg-transparent text-white text-sm focus:outline-none cursor-pointer"
          >
            <option value="Kannur">Kannur</option>
            <option value="Iritty">Iritty</option>
            <option value="Aralam">Aralam</option>
            <option value="Mattannur">Mattannur</option>
            <option value="All">All Regions</option>
          </select>
        </div>
      </div>

      {loading ? (
        <p className="text-slate-400 py-8 text-center">Loading emergency contacts...</p>
      ) : contacts.length === 0 ? (
        <div className="text-center py-12 bg-slate-900 border border-slate-800 rounded-2xl">
          <PhoneCall className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 text-base">No emergency contacts listed for region {selectedCity}.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contacts.map((c) => (
            <div
              key={c._id}
              className="bg-slate-900 border border-slate-800 hover:border-red-500/40 rounded-2xl p-6 shadow-xl transition space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-red-400 bg-red-500/10 px-2.5 py-0.5 rounded-full border border-red-500/20">
                    {c.department}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-2">{c.name}</h3>
                  <p className="text-xs text-slate-400 flex items-center space-x-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{c.city} • {c.address || 'District Office'}</span>
                  </p>
                </div>
              </div>

              <a
                href={`tel:${c.phone}`}
                className="flex items-center justify-center space-x-2 w-full py-3 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-red-600/20 transition"
              >
                <Phone className="w-4 h-4" />
                <span>Call Hotline: {c.phone}</span>
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
