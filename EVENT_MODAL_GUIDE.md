# Event Modal Integration Guide

## Overview
This guide explains how to integrate the interactive Event Modal system into your Felicity map project. The Event Modal displays a beautiful blur effect and shows a list of events when users click on "!" markers on the map.

## Files Created

### 1. `/src/components/EventModal.jsx`
**Purpose**: Reusable modal component that displays events with blur backdrop
**Features**:
- Blur backdrop effect when modal opens
- Animated modal with disco theme
- Lists all events for a location
- Click outside or press ESC to close
- Pauses game while modal is open

### 2. `/src/components/EventModal.css`
**Purpose**: Styling for the modal
**Features**:
- Disco-themed colors (pink, teal, gold)
- Smooth animations
- Responsive design for mobile
- Scrollable event list
- Hover effects

### 3. `/src/assets/content/events.json` (Updated)
**Purpose**: Stores location and event data
**Structure**:
```json
{
  "locationKey": {
    "title": "Location Name 🎉",
    "description": "Location description",
    "events": [
      {
        "name": "Event Name",
        "icon": "🎸",
        "time": "6:00 PM - 9:00 PM",
        "date": "Feb 20, 2026",
        "description": "Event description",
        "registrationLink": "https://..."
      }
    ]
  }
}
```

## How It Works

### Step-by-Step Flow:

1. **Player walks near a "!" marker**
   - The event board becomes interactive within 150 pixels

2. **Player hovers over the marker**
   - If nearby: Board gets a teal tint to show it's clickable
   - If far: No effect

3. **Player clicks on the marker**
   - If nearby: Opens the Event Modal with blur effect
   - If far: Shows message "Walk closer to view events"

4. **Modal displays**:
   - Location title and description
   - List of all events at that location
   - Each event shows: icon, name, time, date, description, registration button

5. **Player closes modal**:
   - Click outside the modal
   - Press ESC key
   - Click the X button
   - Game resumes

## How to Use in Different Versions

### Option 1: Copy All Files (Easiest)
```bash
# Copy these files to your new project:
cp src/components/EventModal.jsx /path/to/new-project/src/components/
cp src/components/EventModal.css /path/to/new-project/src/components/
cp src/assets/content/events.json /path/to/new-project/src/assets/content/
```

### Option 2: Import as Module (Recommended)

1. **In your new project's `index.jsx` or main game file:**

```javascript
// Add these imports at the top
import EventModal from "./components/EventModal.jsx";
import EventsJSON from "./assets/content/events.json";

// Inside your scene's create() method:
create() {
    // ... your existing code ...
    
    // Initialize Event Modal
    this.eventModal = new EventModal(this);
    
    // Setup event boards
    const eventBoards = map.createFromObjects("event_layer", {
        key: "event-board",
    });
    
    eventBoards.forEach((board) => {
        board.setPosition(board.x * mapScale, board.y * mapScale);
        board.setSize(board.width * mapScale, board.height * mapScale);
        board.setDisplaySize(board.width, board.height);
        
        this.physics.world.enable(board);
        board.body.immovable = true;
        board.setInteractive({ useHandCursor: true });
        
        // Store event data
        board.eventData = EventsJSON[board.name] || {};
        
        // Click handler
        board.on('pointerdown', () => {
            const distance = Phaser.Math.Distance.Between(
                player.x, player.y,
                board.x, board.y
            );
            
            if (distance < 150) {
                this.eventModal.show(board.eventData);
            } else {
                // Optional: show "get closer" message
                console.log('Too far from board');
            }
        });
        
        // Optional: Hover effects
        board.on('pointerover', () => {
            const distance = Phaser.Math.Distance.Between(
                player.x, player.y,
                board.x, board.y
            );
            if (distance < 150) {
                board.setTint(0x3DD6D0);
            }
        });
        
        board.on('pointerout', () => {
            board.clearTint();
        });
    });
}
```

## Customization Guide

### Change Colors
Edit `EventModal.css`:
```css
/* Change primary color */
border: 3px solid #YOUR_COLOR;  /* Line 47 */

/* Change gradient */
background: linear-gradient(90deg, #COLOR1 0%, #COLOR2 100%); /* Line 64 */
```

### Change Interaction Distance
Edit `index.jsx`:
```javascript
if (distance < 150) {  // Change 150 to your desired distance in pixels
    this.eventModal.show(board.eventData);
}
```

### Add New Event Properties
1. Update `events.json`:
```json
{
  "name": "Event Name",
  "icon": "🎸",
  "time": "6:00 PM",
  "date": "Feb 20, 2026",
  "description": "Description",
  "registrationLink": "https://...",
  "price": "$10",           // NEW
  "venue": "Main Hall"      // NEW
}
```

2. Update `EventModal.jsx` (around line 87):
```javascript
eventCard.innerHTML = `
    <div class="event-header">
        <span class="event-icon">${event.icon || '🎉'}</span>
        <h4 class="event-name">${event.name}</h4>
    </div>
    <div class="event-details">
        <p class="event-time">
            <span class="detail-icon">🕐</span>
            ${event.time}
        </p>
        <p class="event-date">
            <span class="detail-icon">📅</span>
            ${event.date}
        </p>
        ${event.price ? `<p class="event-price">💰 ${event.price}</p>` : ''}
        ${event.venue ? `<p class="event-venue">📍 ${event.venue}</p>` : ''}
    </div>
    ...
`;
```

## Adding Events to Existing Locations

Edit `events.json` and add events to the `"events"` array:

```json
"felicity_ground": {
    "title": "Felicity Ground 🎉",
    "description": "...",
    "events": [
        {
            "name": "New Event",
            "icon": "🎪",
            "time": "7:00 PM - 10:00 PM",
            "date": "Feb 25, 2026",
            "description": "This is a new event!",
            "registrationLink": "https://example.com/register"
        }
    ]
}
```

## Troubleshooting

### Modal not showing?
- Check browser console for errors
- Ensure EventModal.jsx and EventModal.css are imported
- Verify events.json structure is correct

### Click not working?
- Check if boards are set to interactive: `board.setInteractive()`
- Verify distance calculation in console: `console.log(distance)`
- Check if pointer events are enabled on canvas

### Blur effect not working?
- Some browsers don't support backdrop-filter
- Add fallback in EventModal.css:
```css
background: rgba(26, 26, 46, 0.95);  /* Fallback */
backdrop-filter: blur(10px);
```

### Events not updating?
- Clear browser cache
- Check events.json syntax (use JSON validator)
- Restart development server

## Browser Compatibility

**Supported:**
- Chrome 76+
- Firefox 70+
- Safari 13+
- Edge 79+

**Blur effect requires:**
- Chrome 76+ or Safari 13+ for backdrop-filter
- Fallback: solid dark background in older browsers

## Performance Tips

1. **Limit events per location**: Keep 5-10 events max for performance
2. **Optimize images**: If adding event posters, use compressed images
3. **Lazy load**: For many locations, consider loading events on-demand

## Example: Complete Location Entry

```json
"amphi": {
    "title": "Amphi 🎭",
    "description": "The colosseum of IIITH. A wonderful place to relax after exams.",
    "events": [
        {
            "name": "Rock Concert",
            "icon": "🎸",
            "time": "7:00 PM - 10:00 PM",
            "date": "Feb 20, 2026",
            "description": "Amazing rock bands performing live! Don't miss it!",
            "registrationLink": "https://felicity.iiit.ac.in/register/rock"
        },
        {
            "name": "Comedy Night",
            "icon": "😂",
            "time": "8:00 PM - 10:00 PM",
            "date": "Feb 21, 2026",
            "description": "Top comedians will make you laugh till you cry!",
            "registrationLink": ""
        }
    ]
}
```

## Summary

You've now integrated a professional event modal system that:
- ✅ Shows blur effect when opened
- ✅ Displays event lists beautifully
- ✅ Works with clicks on "!" markers
- ✅ Is fully reusable across projects
- ✅ Matches Felicity disco theme
- ✅ Is mobile-responsive

Just copy the 3 files mentioned above to any new project and follow the integration steps!
