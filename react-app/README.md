# What Happens Behind the Screen? (React)

A one-page, scrolling website for Class 9–12 students that explains how the apps they use every day work.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/
```

- `src/App.jsx`: nav, light/dark theme switch, X-ray mode switch, smooth scrolling (lenis), scroll progress (motion), scroll-reveal
- `src/sections/*.jsx`: one file per section (Hero, Iceberg, BuildLab, OrderFlow, Game, Apis, Journey, XRayLab, Mission)
- `src/styles.css`: all styles and animations

The live API demo calls dog.ceo and open-meteo.com, so it needs internet.
