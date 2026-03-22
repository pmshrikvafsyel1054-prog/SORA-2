export default function VideoPreview({ status, videoUrl }) {
  return (
    <section className="card preview" id="preview">
      <div className="section-title">
        <h2>Preview</h2>
        <p>Once rendering finishes, your video appears here with a download option.</p>
      </div>
      <div className="preview-window">
        {status !== 'completed' && (
          <div className="placeholder">
            <p>Generate a video to see the preview.</p>
            <span className="ghost">Preview ready in seconds</span>
          </div>
        )}
        {status === 'completed' && (
          <>
            <video controls src={videoUrl} />
            <a className="secondary" href={videoUrl} download>
              Download MP4
            </a>
          </>
        )}
      </div>
    </section>
  );
}
