# ACRCloud recognition setup

1. Register at https://console.acrcloud.com/ and create an **Audio & Video Recognition** project with an appropriate music recognition bucket.
2. Copy the project **Host**, **Access Key**, and **Access Secret** from its console.
3. In Vercel, open the concert-lyrics-camera project > Settings > Environment Variables. Add:
   - `ACRCLOUD_HOST` (e.g. `identify-eu-west-1.acrcloud.com`; use YOUR project host)
   - `ACRCLOUD_ACCESS_KEY`
   - `ACRCLOUD_ACCESS_SECRET`
4. Redeploy the project so the serverless function reads the new variables.
5. Open the app on HTTPS, grant camera and microphone access, open camera, and turn on Auto-detect.

**Do not commit real credentials.** Secrets remain server-side in `api/recognize.js`. Recognition uploads approximately 8.5 seconds of microphone audio every 18 seconds when enabled and online. It can incur provider charges and is not guaranteed to recognize live concert versions. Video recording and recognition share the microphone track; browser support and microphone concurrency must be tested on iPhone Safari. Failed recognition leaves the current lyrics displayed.

The serverless function accepts raw audio bytes (max 5 MB), signs the ACRCloud request with HMAC-SHA1, and returns only song metadata. It does not store the sample. Check ACRCloud supported audio formats and browser MediaRecorder output when testing on your target device.

For a public production deployment, add authentication, rate limits and abuse prevention to the proxy before enabling unrestricted recognition.
