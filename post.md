Here's a post you can share:

---

**Built my own YouTube downloader because every site out there is garbage**

Every "free YouTube downloader" site has the same formula: a centered input box, a download button, and 47 ads surrounding it. Pop-ups, trackers, fake "download now" buttons that lead to spyware, and half the time the file is corrupted or has no audio.

So I built my own.

**TubeFetch** — a premium, ad-free YouTube downloader with a proper dark-themed UI:

- **Real yt-dlp backend** — not some wrapper API. Downloads the actual video+audio streams and merges them with FFmpeg
- **Real-time progress tracking** — polls the backend every 500ms so you see actual percentage, not a fake spinner
- **Works with any URL** — YouTube, TikTok, Instagram, Twitter, Vimeo, SoundCloud. yt-dlp handles the extraction
- **No database, no auth, no ads** — paste a link, get a file. That's it
- **Streams from YouTube's CDN** through httpx proxy — no temp files on disk (during extraction), no unnecessary disk I/O
- **Full DASH support** — YouTube separates video and audio streams. The backend automatically picks `bestvideo+bestaudio` and merges into a single MKV with FFmpeg. No more silent 1080p files
- **Dark theme with actual design** — not a generic Bootstrap template. Custom TailwindCSS, glassmorphism header, smooth animations

**Stack:**
- Frontend: Vite + React 19 + TypeScript + TailwindCSS v4
- Backend: FastAPI + yt-dlp + httpx + FFmpeg
- No database. No cookies. No tracking.

The whole thing was built iteratively over a few days — started as a mock landing page, ended up as a fully functional downloader. Every feature was tested against real YouTube URLs (MrBeast's Squid Game video was my test dummy).

Code's on my GitHub if anyone wants to self-host. No ads, no limits, no BS.