# Coy Discover

A mobile first swipe discovery experience for Coy, built as a standalone demo with React, Vite, and Express.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:5173`. The API runs at `http://localhost:3001`. For a production build, run `npm run build` and then `npm start`.

The app seeds 32 fictional profiles on first run and persists swipes and mutual matches in `server/data.json`. To reset the demo, stop the server and remove `server/data.json`; it will be recreated from the seed data on the next start. A small subset of profiles have hidden incoming likes so mutual matches can be demonstrated. Incoming likes are never included in the feed response; only a mutual match is returned after the user likes that profile.

## Product recommendations (Part A)

The assignment's exploration asks for Coy's phone OTP, crush addition, email verification, invite flow, and extra slots. Those flows depend on signing into the live app. The public page was still loading in this environment, so these suggestions are product hypotheses based on the flows in the brief:

1. **A private “crush status” guide.** After adding a crush, explain in one short, skippable screen what happens next: the crush is only notified if they join, and the user's identity is only revealed when interest is mutual. Link to the same explanation from the invite screen. This reduces uncertainty at Coy's most emotionally sensitive moment and reinforces the mutual-only privacy promise.
2. **Invite follow-through and slot clarity.** Add an invite status view showing which invitations were opened or used, plus a simple explanation of available crush slots and how extra slots work before the purchase screen. This gives users a clear next step when an invite has not converted and makes the value of a paid upgrade easier to judge without surprising them.

These are proposals, not observations of authenticated Coy behavior.

## Implementation notes

- `GET /feed` returns only profiles that have not been swiped on.
- `POST /swipe` accepts `profileId` and `action` (`like` or `pass`), persists the swipe, and returns match details only when a like is mutual.
- `GET /matches` returns mutual matches only.
- The UI supports pointer drag gestures, desktop action buttons, match feedback, and an empty state.
- The Home tab intentionally remains blank.

