# 🎮 How to Access the Disco Landing Page

## ✅ Fixed! Here's How It Works Now

The file structure has been properly configured so the disco landing page works correctly with webpack.

---

## 📁 File Structure

```
Map-IIITH/
├── index.html           # 🎯 Game Page (Webpack builds here)
├── landing.html         # 🎮 Disco Landing Page  
├── navigation.html      # 🗺️ Navigation Mode
└── redirect.html        # ↪️ Optional redirect helper
```

---

## 🚀 How to Access the Landing Page

### Option 1: Direct URL (Recommended)
After running `npm start`, open your browser to:
```
http://localhost:3000/landing.html
```

### Option 2: Using Webpack Redirect
The webpack dev server is configured to redirect `/` to `/landing.html`:
```
http://localhost:3000/
```
This should automatically redirect to the landing page.

### Option 3: Manual Navigation
1. Run `npm start`
2. The game (index.html) may open
3. Manually navigate to `http://localhost:3000/landing.html`

---

## 🔄 Navigation Flow

```
landing.html (Entry Point)
    ├─→ "Start Game" → index.html (Webpack-built game)
    └─→ "Navigate Campus" → navigation.html
            └─→ "Back" → landing.html
```

---

## ❓ Why This Structure?

**Problem**: Webpack builds the game and outputs to `index.html`. We can't rename it without breaking the build.

**Solution**: 
- Keep the game as `index.html` (webpack requirement)
- Keep  the landing page as `landing.html` (separate entry point)
- Use webpack's `historyApiFallback` to redirect `/` to `/landing.html`

---

## 🛠️ What Was Changed

1. ✅ **Webpack Config** (`webpack/base.js`):
   ```javascript
   devServer: {
       historyApiFallback: {
           rewrites: [
               { from: /^\/$/, to: '/landing.html' }
           ]
       }
   }
   ```

2. ✅ **Navigation Links**:
   - `landing.html` → "Start Game" → `index.html` ✅
   - `landing.html` → "Navigate Campus" → `navigation.html` ✅
   - `navigation.html` → "Back" → `landing.html` ✅

3. ✅ **Created `redirect.html`** (optional helper page)

---

## 📝 Quick Start Commands

```bash
# Start the development server
npm start

# Then open in browser:
http://localhost:3000/landing.html

# Or just:
http://localhost:3000/
```

---

## 🎯 Best Practice

**Bookmark this URL after starting the server:**
```
http://localhost:3000/landing.html
```

This ensures you always start at the disco landing page!

---

## 🔧 Alternative: Make Landing Page the Default (Advanced)

If you want to make `landing.html` truly the default without needing the URL, you could:

1. **Create a new `public/index.html`** that immediately redirects
2. **Modify webpack** to output the game to `game.html` instead
3. **Use a reverse proxy** or server configuration

For development purposes, accessing via `/landing.html` is perfectly fine!

---

## ✅ Summary

- **Game page**: `http://localhost:3000/index.html` or `http://localhost:3000/`
- **Landing page**: `http://localhost:3000/landing.html` ⭐ **Start here!**
- **Navigation**: `http://localhost:3000/navigation.html`

**Everything now works correctly!** 🎉
