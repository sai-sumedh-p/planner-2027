# Planner 2027 launch video

15 seconds, 1080 x 1920, 30 fps. Made with [Remotion](https://www.remotion.dev/) from the real app, not a mock-up.

```
npm install        # once
npm run preview    # opens the editor in your browser
npm run render     # writes out/planner-2027-promo.mp4
npm run cover      # writes out/cover.png
```

- `stage/timeline.json`: when everything happens, in seconds
- `src/Hook.tsx`, `src/EndCard.tsx`: the words
- `stage/stage.js`: what the app does on each frame. The habits in it are made up
- `scripts/build-app.mjs`: copies `../index.html` and swaps its clock for the video's, so the app's own components, styles and lake can be filmed frame by frame

The app isn't written in React, so its real page runs inside the video and is moved through time. Change the app and render again, and the video changes with it.

Remotion is free for individuals and small companies. See its licence before using it in a bigger one.
