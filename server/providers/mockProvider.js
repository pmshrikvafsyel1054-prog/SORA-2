const SAMPLE_VIDEO_URL =
  'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

export const generateWithMock = async ({ onProgress }) => {
  let progress = 0;

  return new Promise((resolve) => {
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 12) + 8;
      onProgress(Math.min(progress, 96));
      if (progress >= 96) {
        clearInterval(interval);
        setTimeout(() => {
          onProgress(100);
          resolve({ videoUrl: SAMPLE_VIDEO_URL });
        }, 800);
      }
    }, 600);
  });
};
