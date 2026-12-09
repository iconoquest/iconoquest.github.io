# ICONOQUEST React Museum

This parallel migration leaves the existing GitHub Pages site intact. The new app uses React, Vite, Motion, Lucide and Recharts, with an original museum design system (no copied Apple assets). 

## Run it
Install Node.js 22.12+ from nodejs.org. Clone the repository, check out upgrade/react-museum, then:
```sh
cd react-app
npm install
npm test
npm run dev
npm run build
npm run preview
```
Open the URL Vite prints. The build output is dist/. No project-specific Firebase configuration is included. Do not copy the old unauthenticated cloud adapter into this app.

## Firebase integration — beginner steps
1. Create your own Firebase project in the console. Register a web app. Enable Authentication (teacher sign-in, anonymous student accounts) and Firestore in production mode. Web config is public project metadata, not an admin secret.
2. Install Firebase CLI and SDK in your authorized environment. Run firebase login and firebase init from your deployment workspace. Choose Hosting, Firestore and Functions. Set Hosting public directory to react-app/dist if initializing at repository root; choose SPA rewrite. Do not overwrite the source index.html.
3. Build a session-scoped data adapter: teacher creates session; students join with a short-lived code validated by a callable function; backend writes membership; rules permit student access only to their own submissions and teacher access only to sessions they own. Never allow broad collection reads. Use server timestamps and idempotent submission IDs.
4. Replace local store persistence for answers with this authenticated adapter, retaining local settings only. Subscribe to session-scoped changes for the teacher dashboard. Keep anonymous projection separate from private records. Do not collect names or send student answers to AI by default.
5. For AI, revoke any previously shared key, then run firebase functions:secrets:set GROQ_API_KEY. Bind the secret only to a callable Cloud Function. Use a currently supported Groq model, teacher-only authorization, App Check and transactional per-user quotas. Retrieve Wikimedia Commons image metadata and selected historical source excerpts server-side. Treat retrieved material as untrusted data; validate structured output, references, lengths and allowed image IDs. Store generated draft privately; teacher reviews and approves before publishing to session. Never send the key to client code or VITE_* variables.
6. Implement and test rules with Firebase Emulator Suite, including cross-session reads, unauthenticated requests, invalid input and quota abuse. Test offline/retry behavior and deletion/retention. Deploy only after review. Cloud Functions may require billing. No Cloudflare Worker is necessary.

## Current limitations
Local classroom demonstration only. Dashboard does not authenticate or sync, and anonymous presentation is display-only, not anonymization. Wikimedia discovery is online and not AI-selected. AI generation, Firebase backend, PWA/offline install, 3D, pinch gestures and external component registries are not implemented. Existing site is not replaced; deploy dist separately after testing. No claims of WCAG certification. 
