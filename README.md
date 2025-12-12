# Evrything AI - LED Dot Grid Interface

A modern, interactive LED dot grid website for Evrything AI featuring an illuminated dot matrix display with animated patterns and text rendering capabilities.

## Overview

This is a preliminary website showcasing an LED bulb array system where all graphics, logos, text, and user interface elements are rendered using LED dot grids. The interface includes interactive patterns, real-time animation, and text rendering capabilities.

## Features

### 🎨 LED Grid System
- 16x16 main LED dot grid display
- 8x16 text rendering grid
- Dynamic LED illumination with glow effects
- Responsive grid sizing for mobile devices

### ✨ Interactive Patterns
1. **Pulse** - Center outward expanding wave effect
2. **Wave** - Horizontal scrolling wave animation
3. **Spiral** - Rotating spiral pattern
4. **Random** - Random LED flickering effect
5. **Checkerboard** - Alternating checkerboard pattern
6. **Clear** - Turn off all LEDs

### 📝 Text Rendering
- Convert text to LED dot matrix display
- Support for A-Z letters and 0-9 numbers
- Real-time text rendering (max 8 characters)
- Beautiful bitmap font design

### 🎭 Visual Design
- Neon green LED aesthetic (#00ff88)
- Dark cyberpunk theme with glassmorphism
- Smooth animations and transitions
- Glow effects and shadow rendering
- LED-style branding and logo

### 📊 Real-time Statistics
- Active LED count
- Current pattern display
- Grid size information

### 🔌 Interactive Features
- Click individual LEDs to toggle them on/off
- Smooth animation transitions
- Responsive button controls
- Real-time text input rendering

## Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with CSS Grid, animations, and effects
- **Vanilla JavaScript** - No dependencies, pure ES6 implementation

## Project Structure

```
/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # JavaScript logic and LED system
├── README.md           # This file
└── .gitignore          # Git ignore rules
```

## Getting Started

### Open in Browser
Simply open `index.html` in any modern web browser.

```bash
open index.html
# or
firefox index.html
# or double-click the file
```

### No Build Required
This is a static website with no build process or dependencies needed. It runs directly in the browser.

## Usage Guide

### Playing Patterns
1. Click any of the pattern buttons (Pulse, Wave, Spiral, Random, Checkerboard)
2. Watch the animation play on the main LED grid
3. Click "Clear" to stop the animation and reset

### Rendering Text
1. Enter text in the text input field (max 8 characters)
2. Click "Render Text" or press Enter
3. Text appears as LED dot matrix in the text grid
4. Supported characters: A-Z, 0-9, and space

### Manual LED Control
- Click any individual LED to toggle it on/off
- Hover over LEDs to see the border glow effect
- Active LEDs display with bright green glow

### Statistics
- View real-time active LED count
- See current pattern name
- Monitor grid size information

## Browser Compatibility

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Design

The website is fully responsive with breakpoints for:
- **Desktop**: Full 16x16 grid
- **Tablet (768px)**: 12-column grid
- **Mobile (480px)**: 8-column grid

## Animation Details

### Pulse Pattern
Creates an expanding square wave from the center of the grid, with dimming effect on the trailing edge.

### Wave Pattern
Horizontal wave that scrolls left to right continuously, creating a flowing motion effect.

### Spiral Pattern
Rotating spiral with multiple rays emanating from the center, creating a hypnotic effect.

### Random Pattern
Each LED randomly illuminates and extinguishes, with some appearing dimmer than others.

### Checkerboard Pattern
Alternates between two complementary checkerboard patterns for a classic animation effect.

## Performance

- Lightweight (~10KB total)
- Smooth 60 FPS animations
- No external dependencies
- Optimized for mobile devices

## Future Enhancements

Potential additions for future iterations:
- Sound effects synchronized with patterns
- Custom pattern creation tools
- Pattern scheduling and sequencing
- Integration with Evrything AI services
- More bitmap characters and symbols
- Color customization options
- Multi-user synchronization
- Pattern library and presets

## License

Created for Evrything AI

## Contact

For more information about Evrything AI, visit our website.

---

**Illuminating Intelligence** ✨
