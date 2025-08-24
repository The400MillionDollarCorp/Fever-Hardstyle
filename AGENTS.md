# AGENTS.md

## Build/Lint/Test Commands
- **Dev Server**: Use live server extension or `python -m http.server 8000` for local testing
- **No build process**: Static HTML/CSS/JS files served directly
- **Testing**: Manual browser testing - open index.html in browser
- **Live Preview**: https://fever-hardstyle.vercel.app

## Architecture & Structure
- **Type**: Pure vanilla HTML/CSS/JavaScript browser game (FPS-style zombie shooter)
- **Entry point**: index.html - single page application
- **Game logic**: js/script.js - contains all game mechanics and event handlers
- **Styling**: css/style.css - game UI and visual styling
- **Assets**: assets/ directory with imgs/, sounds/, targets/ subdirectories
- **No backend/database**: Client-side only with potential localStorage for scores

## Code Style & Conventions
- **Language**: Vanilla JavaScript (ES6+), HTML5, CSS3
- **Naming**: camelCase for variables/functions, kebab-case for CSS classes/IDs
- **Variables**: Use `var` and `let` (existing style), global scope for game state
- **Functions**: Named functions for game mechanics, arrow functions for event handlers
- **DOM**: Direct getElementById access, dynamic element creation with createElement
- **Comments**: Minimal commenting, TODO comments for future features
- **Audio/Media**: HTML5 audio elements with JavaScript controls
- **Game timing**: setTimeout/setInterval for game progression and animations
