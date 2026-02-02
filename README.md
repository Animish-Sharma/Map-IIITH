# Felicity 2026 - The Disco Edition

Interactive campus map for **Felicity 2026 - The Disco Edition** at IIIT Hyderabad.

## Features

- Retro pixel-art style interactive campus map
- Disco-themed loading screen with vibrant colors
- Walk (Arrow keys/WASD) and Sprint (Shift) controls
- Interactive event boards with location information
- Groovy retro disco aesthetic

## Quick Start

### Using Docker (Recommended)

```bash
# Clone the repository
git clone <repo-url> felicity-2026-map
cd felicity-2026-map

# Start the container
./manage.sh start
```

Visit [http://localhost:3000](http://localhost:3000)

### Stop the container
```bash
./manage.sh stop
```

## Development

### Prerequisites
- Docker OR Node.js 16+
- Git

### Manual Setup (without Docker)
```bash
npm install
npm start
```

## Theme Colors

- **Disco Pink**: `#E84C88`
- **Disco Teal**: `#3DD6D0`  
- **Disco Gold**: `#F5D547`
- **Disco Dark**: `#1A1A2E`

## Project Structure

```
src/
├── index.jsx           # Main Phaser game logic
├── components/         # UI components (DialogManager)
└── assets/
    ├── atlas/          # Player sprite atlas
    ├── content/        # Event data JSON
    ├── iiit/           # Campus tilemap assets (submodule)
    └── felicity2026_logo.jpg
```

## Controls

| Key | Action |
|-----|--------|
| Arrow Keys / WASD | Move around |
| Shift | Sprint |
| Walk near "!" | View event info |

## License

MIT License - See [LICENSE](LICENSE) for details.

---

Made with love for Felicity 2026 - IIIT Hyderabad
