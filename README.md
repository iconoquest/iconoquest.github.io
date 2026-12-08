# ICONOQUEST AI — integration guide

The static website can run on GitHub Pages. Do not put Groq secrets in JavaScript. Revoke any previously shared API key.

## Firebase setup (teammate)
1. Create a Firebase project and register a web app. Configure Authentication (anonymous students and teacher sign-in).
2. Create Firestore in production mode. Implement class/session membership, per-user submission ownership, teacher-only reads and writes to published lesson content. Deny all other access. Test with the emulator before deploying.
3. Use Firebase CLI: firebase login; firebase init (Hosting, Firestore, Functions). Select your own project; do not commit credentials.
4. Implement a callable teacher-only Cloud Function for generation, enforce custom claims, App Check and per-teacher quotas. Store GROQ_API_KEY using firebase functions:secrets:set GROQ_API_KEY and bind it to the function. Choose a supported Groq model from the current model catalog.
5. Retrieve historical sources via Wikimedia APIs; pass bounded excerpts and image metadata to Groq as untrusted data. Require structured output with references to retrieved IDs, validate types and lengths, reject unknown IDs and never trust generated URLs. Teacher reviews all material before publication.
6. Replace js/cloud.js with the authenticated session-scoped Firestore adapter; use serverTimestamp and stable submission IDs. Test failed writes and reconnects. Never enable public reads of student answers.
7. Deploy with firebase deploy only after testing. No Cloudflare Workers required.

## Current branch
The museum searches Wikimedia Commons and provides zoom and attribution. Existing Firestore integration is unchanged except for handling failed writes in the main group submission flow; it is not production-ready. AI generation, secure teacher authentication and classroom synchronization still require implementation. No live AI service is configured.

## Manual checks
- Open home and verify stage labels and source image.
- Select a group, submit with network disconnected: progress must not advance on failure.
- Reach Decode, search Byzantine icon Sinai, inspect attribution and zoom.
- Verify keyboard navigation and reduced motion.
- Verify no personal names are entered in quiz; use a random classroom code.
