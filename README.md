# 🐱 Cat Paw Game - Installable iPad App

An addictive game designed specifically for cats to play on iPad! This Progressive Web App (PWA) can be installed directly on your iPad like a native app.

## 🎮 Game Features

- **Moving Targets**: Mice, fish, butterflies, and laser dots that move randomly
- **Addictive Gameplay**: Increasing difficulty and scoring system
- **Cat-Optimized**: Large touch targets perfect for paws
- **Visual Effects**: Explosions, screen shake, and ripple effects
- **Sound Effects**: Audio feedback for catches and misses
- **Full Screen**: Immersive gameplay experience

## 📱 Installation on iPad

### Method 1: Install as PWA (Recommended)

1. **Generate Icons First**:
   - Open `create-icons.html` in Safari on your computer
   - Click "Download Icons" to get `icon-192.png` and `icon-512.png`
   - Place these files in the same folder as your game files

2. **Host the Game**:
   - Upload all files to a web server (GitHub Pages, Netlify, etc.)
   - Or use a local server for testing

3. **Install on iPad**:
   - Open Safari on your iPad
   - Navigate to your game URL
   - Tap the Share button (square with arrow)
   - Select "Add to Home Screen"
   - Tap "Add" to install

### Method 2: Local Testing

1. **Generate Icons**:
   - Open `create-icons.html` in any browser
   - Download the generated icons

2. **Serve Locally**:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   ```

3. **Access on iPad**:
   - Connect iPad to same network
   - Open Safari and go to `http://your-computer-ip:8000`
   - Follow installation steps above

## 🎯 How to Play

1. Tap "Start Game"
2. Let your cat tap the moving targets:
   - 🐭 **Mice** (1 point) - Wiggle and move around
   - 🐟 **Fish** (2 points) - Swimming motion
   - 🦋 **Butterflies** (3 points) - Flutter around
   - 🔴 **Laser Dots** (5 points) - Pulsing red dots

3. Game gets harder as score increases:
   - More targets appear
   - Faster spawn rates
   - More challenging patterns

## 🛠️ Technical Details

- **Progressive Web App** with offline support
- **Service Worker** for caching and performance
- **Touch-optimized** for iPad screens
- **Fullscreen mode** when installed
- **Responsive design** works on all screen sizes

## 📁 File Structure

```
cat-game/
├── index.html          # Main game page
├── game.js            # Game logic and mechanics
├── manifest.json      # PWA configuration
├── sw.js             # Service worker for offline support
├── create-icons.html  # Icon generator utility
├── icon-192.png      # App icon (192x192)
├── icon-512.png      # App icon (512x512)
└── README.md         # This file
```

## 🐾 Tips for Maximum Cat Engagement

- **Screen Position**: Place iPad flat on floor or low table
- **Brightness**: Increase screen brightness for better visibility
- **Volume**: Enable sound for audio feedback
- **Supervision**: Always supervise your cat during play
- **Screen Protection**: Consider a screen protector

## 🔧 Customization

You can easily modify the game by editing:
- **Target types**: Add new animals in `game.js`
- **Colors**: Change background gradients in `index.html`
- **Difficulty**: Adjust spawn rates and scoring in `game.js`
- **Sounds**: Modify audio frequencies in the `createSound` function

Enjoy watching your cat become addicted to this digital hunting game! 🐱🎮