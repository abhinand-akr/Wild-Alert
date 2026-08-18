import { useState, useEffect } from 'react';
import API from '../../api/axios';
import { MessageSquare, Star, Calendar } from 'lucide-react';

export const ViewFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const { data } = await API.get('/feedback');
        setFeedbacks(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeedback();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <MessageSquare className="w-6 h-6 text-emerald-400" />
          <span>User Feedback & Suggestions</span>
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Review ratings and comments submitted by registered citizens.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        {loading ? (
          <p className="text-slate-400 text-center py-8">Loading feedback entries...</p>
        ) : feedbacks.length === 0 ? (
          <p className="text-slate-500 text-center py-8">No community feedback received yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {feedbacks.map((item) => (
              <div
                key={item._id}
                className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-5 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold text-xs">
                        {item.userId?.name ? item.userId.name.charAt(0).toUpperCase() : 'U'}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">
                          {item.userId?.name || 'Citizen'}
                        </div>
                        <div className="text-xs text-slate-400">{item.userId?.email || 'N/A'}</div>
                      </div>
                    </div>

                    <div className="flex space-x-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= item.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 bg-slate-900/50 p-3 rounded-lg border border-slate-800 italic">
                    &ldquo;{item.message}&rdquo;
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-700/40">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(item.timestamp || item.createdAt).toLocaleDateString()}</span>
                  </span>
                  <span>Region: {item.userId?.city || 'Kannur'}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
