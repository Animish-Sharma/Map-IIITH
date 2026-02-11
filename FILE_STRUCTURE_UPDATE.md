# 🎉 File Structure Update

## Files Were Reorganized

To make the disco landing page the **default entry point** when running `npm start`, the files have been reorganized:

### Changes Made:

1. **`landing.html` → `index.html`**  
   The disco landing page is now the main entry point

2. **`index.html` → `game.html`**  
   The existing game page is now called `game.html`

3. **Updated all navigation links** to reflect the new file names

---

## Current File Structure

```
Map-IIITH/
├── index.html                         # 🎮 DISCO LANDING PAGE (Entry Point)
├── game.html                          # 🎯 Map Game (formerly index.html)
├── navigation.html                    # 🗺️ Navigation Mode
├── src/
│   ├── landing/
│   │   ├── landing.css               # Landing page styles
│   │   └── landing.js                # Landing interactions (updated links)
│   ├── navigation/
│   │   ├── navigation.css            # Navigation styles
│   │   └── navigation.js             # Navigation logic (updated links)
│   └── components/
│       ├── EventModal.css            # Brown/yellow disco theme
│       └── EventModal.jsx
```

---

## Navigation Flow (Updated)

```
npm start → Opens index.html (Landing Page)
    ↓
User sees two options:
    ├─→ "Start Game" → game.html (Interactive Map Game)
    └─→ "Navigate Campus" → navigation.html
            ↓
            "Back" button → index.html (Landing Page)
```

---

## How It Works Now

When you run **`npm start`**:

1. ✅ Webpack dev server starts at `http://0.0.0.0:3000/`
2. ✅ Opens `index.html` (the disco landing page)
3. ✅ User chooses between Game or Navigation mode
4. ✅ All links work correctly

---

## Quick Reference

| URL | Page | Description |
|-----|------|-------------|
| `/` or `/index.html` | Landing Page | Disco-themed entry point |
| `/game.html` | Map Game | Interactive game experience |
| `/navigation.html` | Navigation Mode | Map-only exploration |

---

**Result**: Now when you do `npm start`, you'll see the beautiful disco landing page first! 🎉
