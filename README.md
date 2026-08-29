# TubeFetch

YouTube video/audio downloader with premium UI.

## Stack

- Frontend: Vite + React 19 + TypeScript + TailwindCSS v4
- Backend: FastAPI + yt-dlp + FFmpeg

## Setup

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`

## Features

- Paste YouTube URL → fetch video info
- Quality selector (video + audio formats)
- Real-time download progress
- MKV output with merged audio
- Dark/light theme toggle
