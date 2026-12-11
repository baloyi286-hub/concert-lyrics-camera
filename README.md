# Concert Lyrics Camera

React + TypeScript PWA for concert recording with **screen-only lyrics**. Lyrics are UI overlays and are not composited into the recorded MediaRecorder stream.

## Run

```bash
npm install
npm run dev
npm run build
```

Deploy to Vercel as a Vite project. HTTPS is required for camera access on phones.

## Features

- Artist search via MusicBrainz recording search, with direct song search fallback
- LRCLIB lyrics lookup on demand, localStorage caching, manual lyrics input, and offline saved songs
- Camera preview and microphone video capture; front/rear switching and best-effort resolution/fps requests
- Countdown, live recording, recording timer, downloadable video, and recording-safe song switching
- Movable lyrics panel, font size, opacity, color, manual scroll and auto-scroll speed
- Favourites and concert setlist; bottom song picker; screen wake lock where supported
- Prefetching of nearby song lyrics, online/offline status, error handling

## Important limitations

Browser camera capabilities and video encoding are device/browser-dependent. 4K/60fps cannot be guaranteed, especially on iOS Safari. Some mobile browsers may stop or interrupt recording when backgrounded or under memory pressure. MediaRecorder output formats vary (WebM/MP4); downloaded files retain the browser's actual recording format. MusicBrainz is rate limited and not a definitive complete artist catalogue; the recording search provides discovery, not guaranteed exhaustive coverage. LRCLIB may not contain lyrics for every track. Lyrics copyright and commercial redistribution rights require separate review. Downloading a video to the Photos library may require user interaction on iOS.

## Roadmap

Native React Native app for greater camera control, stabilization and gallery integration; richer artist discography and album browsing; IndexedDB for larger offline libraries; native quality presets and improved recording resilience; licensed lyrics provider integration.
