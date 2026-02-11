# 🎮 IIITH Disco Map Experience

## Project Overview

A disco-themed landing page system for the IIIT Hyderabad campus experience, featuring two distinct modes:
1. **IIITH Map Game** - Interactive gameplay experience with characters
2. **Campus Navigation** - Clean, directional map-only navigation

## 🎨 Features

### Landing Page (`landing.html`)
- **Disco/Retro Neon Theme**
  - Animated rotating light beams
  - Neon purple, pink, electric blue, and glowing yellow colors
  - Retro grid overlay
  - Glitch text effects
  
- **Interactive Elements**
  - Two large glowing option cards (Game & Navigation)
  - 3D card tilt on hover
  - Particle effects on click
  - Parallax background animation
  
- **Music Toggle** (Optional)
  - Looping disco/synth background music
  - Mute/unmute button
  
- **Smooth Transitions**
  - Fade in/out page transitions
  - Animated button glows
  - Floating icons

- **Keyboard Shortcuts**
  - `1` - Go to Game
  - `2` - Go to Navigation
  - `M` - Toggle Music

### Navigation Mode (`navigation.html`)
- **Map-Only Experience**
  - NO characters
  - NO player movement
  - NO game mechanics
  - Pure exploration and navigation

- **Highlighted Routes** (Mandatory)
  - Main Gate → Felicity Ground (Pink/Magenta)
  - Main Gate → Himalaya (Cyan)
  - Felicity Ground → Himalaya (Yellow)
  - Glowing arrows indicating direction
  - Animated dashed paths
  - Route labels along paths

- **Interactive Map Controls**
  - **Zoom**: Mouse scroll, pinch gesture, +/− buttons
  - **Pan**: Click & drag (desktop), touch & drag (mobile)
  - **Reset View**: Center map button
  - **Toggle Routes**: Show/hide route labels

- **Disco Theme Styling**
  - Neon outlines on buildings
  - Glowing paths with animated dashes
  - Retro grid background
  - Glow effects on hover

- **UI Controls**
  - Minimal, clean interface
  - Floating zoom/reset buttons
  - Route toggle button
  - Instructions panel (auto-hides)

- **Keyboard Shortcuts**
  - `+/-` - Zoom in/out
  - `R` - Reset view
  - `T` - Toggle routes
  - `Arrow Keys` - Pan map
  - `ESC` - Go back to landing

- **Mobile Optimized**
  - Touch gestures
  - Pinch-to-zoom
  - Drag to pan
  - Responsive layout

## 📁 File Structure

```
Map-IIITH/
├── landing.html                    # Main landing page
├── navigation.html                 # Navigation mode page
├── index.html                      # Existing game page
├── src/
│   ├── landing/
│   │   ├── landing.css            # Landing page styles
│   │   ├── landing.js             # Landing page interactions
│   │   └── disco-music.mp3        # Optional background music
│   ├── navigation/
│   │   ├── navigation.css         # Navigation mode styles
│   │   └── navigation.js          # Navigation mode logic
│   └── components/
│       ├── EventModal.css         # Updated with brown/yellow disco colors
│       └── EventModal.jsx
```

## 🎨 Color Palette

### Landing Page (Neon Disco)
- **Primary Pink**: `#ff00ff`
- **Electric Cyan**: `#00ffff`
- **Bright Yellow**: `#ffff00`
- **Hot Pink**: `#ff6ec7`
- **Purple**: `#9d00ff`
- **Background**: Dark gradients (`#0a0015`, `#1a0033`, `#000428`)

### Navigation Mode (Disco Neon)
- **Route 1 (Main Gate → Felicity)**: `#ff00ff` (Magenta)
- **Route 2 (Main Gate → Himalaya)**: `#00ffff` (Cyan)
- **Route 3 (Felicity → Himalaya)**: `#ffff00` (Yellow)

### Event Modal (Brown/Yellow Disco)
- **Primary Gold**: `#daa520` (Goldenrod)
- **Dark Brown**: `#8b6914`
- **Border Gold**: `#b8860b`
- **Light Yellow**: `#f0e68c` (Khaki)
- **Background**: Warm brown gradients (`#2d2416`, `#3d311f`)

## 🚀 Usage

### Starting the Experience

1. **Open Landing Page**
   ```
   Open: landing.html
   ```

2. **Choose Your Path**
   - Click "Start Game" → Goes to existing IIITH map game
   - Click "Navigate Campus" → Goes to navigation-only mode

### Navigation Mode Controls

**Desktop:**
- Zoom: Mouse wheel or +/− buttons
- Pan: Click and drag
- Reset: Click reset button or press R

**Mobile:**
- Zoom: Pinch gesture or +/− buttons
- Pan: Touch and drag
- Reset: Tap reset button

**Keyboard:**
- `+`/`-` : Zoom in/out
- `R` : Reset view
- `T` : Toggle route labels
- `Arrow Keys` : Pan map
- `ESC` : Return to landing page

## 🎯 Navigation Routes

The navigation mode displays three pre-defined routes with glowing arrows and labels:

1. **Main Gate → Felicity Ground**
   - Color: Pink/Magenta (#ff00ff)
   - Curved path from entrance to main event area

2. **Main Gate → Himalaya**
   - Color: Cyan (#00ffff)
   - Curved path from entrance to hostel area

3. **Felicity Ground → Himalaya**
   - Color: Yellow (#ffff00)
   - Direct path between event ground and hostel

## 📱 Responsive Design

- **Desktop**: Full-featured experience with hover effects
- **Tablet**: Touch-optimized controls
- **Mobile**: Simplified UI, essential controls only
- **Landscape**: Optimized layout for horizontal viewing

## ♿ Accessibility

- Keyboard navigation support
- Focus states for interactive elements
- Reduced motion support for users with motion sensitivity
- High contrast neon colors for visibility
- Screen reader friendly structure

## 🔧 Technical Implementation

### Technologies Used
- **HTML5**: Semantic structure
- **CSS3**: Animations, gradients, filters, transforms
- **Vanilla JavaScript**: No dependencies
- **SVG**: Scalable map graphics
- **Web Fonts**: Orbitron (retro), Rajdhani (modern sans-serif)

### Performance
- Smooth 60fps animations
- Hardware-accelerated transforms
- Optimized for mobile devices
- Minimal JavaScript overhead

### Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 🎵 Optional: Background Music

To add disco music:
1. Add an MP3 file to `src/landing/disco-music.mp3`
2. The music toggle button will enable/disable playback
3. Auto-play may be blocked by browsers (user interaction required)

## 📝 Notes

- The landing page is a **gateway only** - it doesn't modify the existing game
- Navigation mode is **purely exploratory** - no gameplay elements
- All pages maintain the disco theme for visual consistency
- Event modal updated with brown/yellow disco colors as requested

## 🎨 Design Philosophy

The design follows these principles:
- **Energetic**: Dynamic animations and glowing effects
- **Retro-Futuristic**: 80s disco meets modern neon aesthetics
- **Intuitive**: Clear visual hierarchy and easy navigation
- **Clean**: Minimal clutter despite vibrant styling
- **Engaging**: Interactive elements encourage exploration

## 🔄 Navigation Flow

```
landing.html
    ├─→ index.html (Existing Game)
    └─→ navigation.html (New Navigation Mode)
            └─→ landing.html (Back button)
```

## 👥 Credits

Made with 💖 by Tech Team

---

**Entry Point**: Start with `landing.html` for the full disco experience!
