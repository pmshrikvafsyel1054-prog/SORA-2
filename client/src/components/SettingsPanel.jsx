const STYLE_OPTIONS = ['Cinematic', 'Anime', 'Documentary', 'Retro', 'Abstract'];
const RESOLUTION_OPTIONS = ['720p', '1080p', '4K'];
const ASPECT_OPTIONS = ['16:9', '9:16', '1:1', '21:9'];

export default function SettingsPanel({ settings, onChange, models }) {
  const update = (key, value) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div className="settings" id="features">
      <h3>Advanced settings</h3>
      <div className="settings-grid">
        <label className="field">
          <span>Video style</span>
          <select value={settings.style} onChange={(event) => update('style', event.target.value)}>
            {STYLE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Duration (seconds)</span>
          <input
            type="number"
            min="3"
            max="30"
            value={settings.duration}
            onChange={(event) => update('duration', Number(event.target.value))}
          />
        </label>
        <label className="field">
          <span>Resolution</span>
          <select value={settings.resolution} onChange={(event) => update('resolution', event.target.value)}>
            {RESOLUTION_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Aspect ratio</span>
          <select value={settings.aspectRatio} onChange={(event) => update('aspectRatio', event.target.value)}>
            {ASPECT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Model</span>
          <select value={settings.model} onChange={(event) => update('model', event.target.value)}>
            {models.length === 0 && <option value="studio-v1">studio-v1</option>}
            {models.map((model) => (
              <option key={model.id} value={model.id}>
                {model.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
