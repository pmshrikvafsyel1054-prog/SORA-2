import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import SettingsPanel from './components/SettingsPanel.jsx';
import HistoryPanel from './components/HistoryPanel.jsx';
import VideoPreview from './components/VideoPreview.jsx';
import { createHistoryEntry, loadHistory, saveHistory } from './storage/history.js';

const DEFAULT_SETTINGS = {
  style: 'Cinematic',
  duration: 8,
  resolution: '1080p',
  aspectRatio: '16:9',
  model: 'studio-v1'
};

const EMPTY_STATE = {
  prompt: '',
  settings: DEFAULT_SETTINGS,
  status: 'idle',
  progress: 0,
  videoUrl: '',
  error: ''
};

export default function App() {
  const [prompt, setPrompt] = useState(EMPTY_STATE.prompt);
  const [settings, setSettings] = useState(EMPTY_STATE.settings);
  const [status, setStatus] = useState(EMPTY_STATE.status);
  const [progress, setProgress] = useState(EMPTY_STATE.progress);
  const [videoUrl, setVideoUrl] = useState(EMPTY_STATE.videoUrl);
  const [error, setError] = useState(EMPTY_STATE.error);
  const [history, setHistory] = useState(() => loadHistory());
  const [jobId, setJobId] = useState(null);
  const [availableModels, setAvailableModels] = useState([]);

  const canGenerate = useMemo(() => prompt.trim().length > 8 && status !== 'loading', [prompt, status]);

  useEffect(() => {
    const fetchModels = async () => {
      try {
        const response = await fetch('/api/models');
        if (!response.ok) {
          throw new Error('Unable to load models.');
        }
        const data = await response.json();
        setAvailableModels(data.models || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchModels();
  }, []);

  useEffect(() => {
    if (!jobId || status !== 'loading') {
      return undefined;
    }

    const interval = setInterval(async () => {
      try {
        const response = await fetch(`/api/jobs/${jobId}`);
        if (!response.ok) {
          throw new Error('Failed to fetch job status.');
        }
        const data = await response.json();
        setProgress(data.progress);
        if (data.status === 'completed') {
          setStatus('completed');
          setVideoUrl(data.videoUrl);
          updateHistory(jobId, data);
          clearInterval(interval);
        }
        if (data.status === 'failed') {
          setStatus('failed');
          setError(data.error || 'Generation failed.');
          updateHistory(jobId, data);
          clearInterval(interval);
        }
      } catch (err) {
        setStatus('failed');
        setError('We lost connection while checking your job.');
        updateHistory(jobId, { status: 'failed', error: 'Connection lost.' });
        clearInterval(interval);
      }
    }, 1200);

    return () => clearInterval(interval);
  }, [jobId, status]);

  const updateHistory = (id, data) => {
    setHistory((prev) => {
      const next = prev.map((entry) => (entry.id === id ? { ...entry, ...data } : entry));
      saveHistory(next);
      return next;
    });
  };

  const handleGenerate = async () => {
    setStatus('loading');
    setProgress(0);
    setVideoUrl('');
    setError('');

    const entry = createHistoryEntry({ prompt, settings });
    setHistory((prev) => {
      const next = [entry, ...prev].slice(0, 8);
      saveHistory(next);
      return next;
    });

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, settings })
      });
      if (!response.ok) {
        throw new Error('Generation request failed.');
      }
      const data = await response.json();
      setJobId(data.jobId);
      setStatus('loading');
      updateHistory(entry.id, { id: data.jobId, status: 'queued' });
    } catch (err) {
      setStatus('failed');
      setError(err.message || 'Unable to start generation.');
      updateHistory(entry.id, { status: 'failed', error: err.message });
    }
  };

  const handleSelectHistory = (item) => {
    setPrompt(item.prompt);
    setSettings(item.settings);
    setStatus(item.status === 'completed' ? 'completed' : 'idle');
    setProgress(item.progress || 0);
    setVideoUrl(item.videoUrl || '');
    setError(item.error || '');
    setJobId(item.id || null);
  };

  return (
    <div className="app">
      <Header />
      <main className="main">
        <section className="card hero">
          <div className="hero-copy">
            <p className="eyebrow">AI Video Studio</p>
            <h1>Turn your ideas into cinematic video in minutes.</h1>
            <p className="subcopy">
              Sora Studio helps you generate polished scenes with natural motion, cinematic lighting, and
              stylistic control. Start with a prompt and tweak the advanced settings for pixel-perfect
              results.
            </p>
          </div>
          <div className="hero-cta">
            <label className="field">
              <span>Describe your scene</span>
              <textarea
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                placeholder="A misty forest at sunrise, slow cinematic pan, soft fog and golden light"
                rows={4}
              />
            </label>
            <SettingsPanel settings={settings} onChange={setSettings} models={availableModels} />
            <button className="primary" onClick={handleGenerate} disabled={!canGenerate}>
              {status === 'loading' ? 'Generating…' : 'Generate Video'}
            </button>
            <div className="status">
              {status === 'loading' && (
                <div className="progress">
                  <div className="bar" style={{ width: `${progress}%` }} />
                  <span>{Math.max(progress, 6)}% rendering</span>
                </div>
              )}
              {status === 'failed' && <p className="error">{error}</p>}
            </div>
          </div>
        </section>

        <section className="grid">
          <VideoPreview status={status} videoUrl={videoUrl} />
          <HistoryPanel history={history} onSelect={handleSelectHistory} />
        </section>
      </main>
    </div>
  );
}
