import { useState } from 'react';
import API from '../../api/axios';
import { Upload, Video, AlertTriangle, ShieldCheck, Loader2, Target, Layers } from 'lucide-react';

export const UploadVideo = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [detectionResult, setDetectionResult] = useState(null);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setDetectionResult(null);
      setError('');
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a video file first.');
      return;
    }

    setLoading(true);
    setError('');
    const formData = new FormData();
    formData.append('video', file);

    try {
      const { data } = await API.post('/detections/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setDetectionResult(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Video upload or processing failed.');
    } finally {
      setLoading(false);
    }
  };

  const formatConfidence = (conf) => {
    if (!conf) return 'N/A';
    return `${Math.round(conf * 100)}%`;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <Upload className="w-6 h-6 text-emerald-400" />
          <span>Upload & Analyze Species Video</span>
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Upload video recordings from your phone or CCTV feed. Our AI Detection System will analyze the frames for dangerous species.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        {error && (
          <div className="mb-4 bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleUpload} className="space-y-6">
          <div className="border-2 border-dashed border-slate-700 hover:border-emerald-500 rounded-2xl p-8 text-center bg-slate-800/30 hover:bg-slate-800/60 transition cursor-pointer relative">
            <input
              type="file"
              accept="video/*"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <Video className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-white">
              {file ? file.name : 'Click or Drag & Drop Video File'}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Supports MP4, AVI, MOV (Max size: 50MB)
            </p>
          </div>

          {preview && (
            <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
              <p className="text-xs font-semibold text-slate-300 mb-2">Video File Preview:</p>
              <video src={preview} controls className="w-full max-h-64 rounded-lg bg-black" />
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !file}
            className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-emerald-600/20 transition flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Analyzing Video Frames with Detection Engine...</span>
              </>
            ) : (
              <>
                <Upload className="w-5 h-5" />
                <span>Process Video for Species Detection</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Detection Result Card */}
      {detectionResult && (
        <div className={`p-6 rounded-2xl border ${detectionResult.isDangerous ? 'bg-red-950/40 border-red-500/50' : 'bg-emerald-950/40 border-emerald-500/50'} shadow-2xl animate-fade-in`}>
          <div className="flex items-start space-x-4">
            <div className={`p-3 rounded-xl ${detectionResult.isDangerous ? 'bg-red-600 text-white' : 'bg-emerald-600 text-white'}`}>
              {detectionResult.isDangerous ? <AlertTriangle className="w-8 h-8" /> : <ShieldCheck className="w-8 h-8" />}
            </div>
            <div className="flex-1">
              <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                Analysis Complete
              </span>
              <div className="flex items-center space-x-3 mt-2">
                <h2 className="text-xl font-bold text-white">
                  Result: {detectionResult.result}
                </h2>
                {detectionResult.confidence && (
                  <span className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-lg text-sm text-emerald-400 font-mono">
                    <Target className="w-3 h-3 inline mr-1" />
                    Confidence: {formatConfidence(detectionResult.confidence)}
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-300 mt-1">
                {detectionResult.isDangerous
                  ? '🚨 High Alert: A dangerous wild animal was identified! An emergency notification has been broadcasted to registered citizens in your region.'
                  : '✅ Safe: No dangerous animal detected in the uploaded video stream.'}
              </p>
            </div>
          </div>

          {/* Detailed Detections */}
          {detectionResult.allDetections && detectionResult.allDetections.length > 0 && (
            <div className="mt-6 pt-4 border-t border-slate-700/50">
              <h3 className="text-sm font-semibold text-slate-300 flex items-center space-x-2 mb-3">
                <Layers className="w-4 h-4" />
                <span>All Detections ({detectionResult.allDetections.length})</span>
              </h3>
              <div className="space-y-2">
                {detectionResult.allDetections.map((det, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
                    <div className="flex items-center space-x-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${det.is_dangerous ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                        {det.is_dangerous ? <AlertTriangle className="w-3 h-3 inline" /> : <ShieldCheck className="w-3 h-3 inline" />}
                        {det.display_name || det.class_name}
                      </span>
                      <span className="text-xs text-slate-400">Frame #{det.frame_number}</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="font-mono text-emerald-400">
                        {formatConfidence(det.confidence)}
                      </span>
                      {det.bbox && det.bbox.length === 4 && (
                        <span className="text-xs text-slate-500 font-mono">
                          [{det.bbox.map(b => (b * 100).toFixed(1)).join(', ')}%]
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Video Info */}
          {detectionResult.detection && (
            <div className="mt-4 pt-4 border-t border-slate-700/50">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-slate-400">Frames Processed</p>
                  <p className="text-white font-semibold">{detectionResult.detection.frames_processed || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-slate-400">Processing Time</p>
                  <p className="text-white font-semibold">{detectionResult.detection.processing_time_ms ? `${detectionResult.detection.processing_time_ms.toFixed(0)}ms` : 'N/A'}</p>
                </div>
                <div>
                  <p className="text-slate-400">Primary Species</p>
                  <p className="text-white font-semibold">{detectionResult.detection.primary_species || 'None'}</p>
                </div>
                <div>
                  <p className="text-slate-400">Primary Confidence</p>
                  <p className="text-white font-semibold">{detectionResult.detection.primary_confidence ? formatConfidence(detectionResult.detection.primary_confidence) : 'N/A'}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
