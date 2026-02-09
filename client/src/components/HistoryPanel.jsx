export default function HistoryPanel({ history, onSelect }) {
  return (
    <section className="card history" id="history">
      <div className="section-title">
        <h2>Session history</h2>
        <p>Saved locally in this browser. No sign-in required.</p>
      </div>
      <div className="history-list">
        {history.length === 0 && <p className="empty">No videos yet. Your latest runs show up here.</p>}
        {history.map((item) => (
          <button key={item.id} className="history-item" onClick={() => onSelect(item)}>
            <div>
              <h4>{item.prompt.slice(0, 36)}{item.prompt.length > 36 ? '…' : ''}</h4>
              <p>{item.settings.style} · {item.settings.duration}s · {item.settings.resolution}</p>
            </div>
            <span className={`status-pill ${item.status}`}>{item.status}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
