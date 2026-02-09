# Sora Studio

A modern, responsive AI video generation experience with a minimal UI, advanced controls, and session history stored locally.

## Features

- Prompt-driven AI video generation workflow.
- Advanced settings for style, duration, resolution, aspect ratio, and model selection.
- Live progress indicator, error handling, and smooth feedback states.
- Video preview and one-click download.
- Session history stored in local storage (no authentication).
- Pluggable provider layer to swap AI video generation APIs.

## Tech Stack

- **Frontend:** React + Vite
- **Backend:** Node.js + Express

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp server/.env.example server/.env
   ```
   - Use `VIDEO_PROVIDER=mock` for the built-in demo flow.
   - Switch to `VIDEO_PROVIDER=http` and set `VIDEO_API_URL` + `VIDEO_API_KEY` for a real provider.

3. **Run the app**
   ```bash
   npm run dev
   ```

4. **Open the UI**
   - Frontend: `http://localhost:5173`
   - Backend: `http://localhost:8080`

## Provider Notes

The backend includes a small provider registry in `server/providers/` to keep integrations modular:

- `mock` simulates progress and returns a sample video URL.
- `http` sends the prompt + settings to an external API and expects a `videoUrl` response.

To add another provider, create a new module in `server/providers` and register it in `server/providers/index.js`.

## Example API Payload

```json
{
  "prompt": "A misty forest at sunrise, slow cinematic pan",
  "settings": {
    "style": "Cinematic",
    "duration": 8,
    "resolution": "1080p",
    "aspectRatio": "16:9",
    "model": "studio-v1"
  }
}
```
