export const generateWithHttp = async ({ jobId, prompt, settings }) => {
  const apiUrl = process.env.VIDEO_API_URL;
  const apiKey = process.env.VIDEO_API_KEY;

  if (!apiUrl || !apiKey) {
    throw new Error('VIDEO_API_URL and VIDEO_API_KEY must be set for the http provider.');
  }

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      jobId,
      prompt,
      settings
    })
  });

  if (!response.ok) {
    throw new Error(`Provider request failed (${response.status})`);
  }

  const data = await response.json();
  if (!data.videoUrl) {
    throw new Error('Provider response missing videoUrl.');
  }

  return { videoUrl: data.videoUrl };
};
