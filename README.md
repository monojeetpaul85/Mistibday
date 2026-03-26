# 💖 Premium Romantic Birthday Website

An emotional, cinematic, highly interactive romantic birthday website built with pure HTML, CSS, and JavaScript.

---

## 🎯 Features

✨ **Dark Romantic Theme** - Modern, moody purple & pink gradients with glassmorphism cards
💌 **Typing Love Letter** - Beautiful animated love letter text appears word by word
💕 **Flip Cards** - Animated flip cards with glowing borders and hover effects  
📸 **Photo Gallery** - Masonry layout, hover zoom, full-screen modal viewing
🎶 **Spotify Integration** - Embedded Spotify playlist player
💑 **Relationship Counter** - Shows days together with animated counting
🎂 **Birthday Countdown** - Live countdown timer to her next birthday
💥 **Surprise Button** - Full-screen explosion with hearts and glowing message
🎭 **Floating Elements** - Floating hearts and romantic messages throughout
🎨 **Smooth Animations** - Glassmorphism, glow effects, parallax, fade-ins
📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile

---

## 🚀 Getting Started

1. **Download and Place Files**
   - `index.html`
   - `style.css`
   - `script.js`
   - `images/` folder

2. **Add Your Photos**
   - Place photos in the `images/` folder
   - Update image array in `script.js` (see customization below)

3. **Open in Browser**
   - Simply open `index.html` in any modern web browser
   - Or use a local server: `python -m http.server`

---

## ✏️ Customization Guide

### 1. **Add Your Photos**

In `script.js`, find `GALLERY_IMAGES`:

```javascript
const GALLERY_IMAGES = [
    'images/photo1.jpg',
    'images/photo2.jpg',
    'images/photo3.jpg',
    // Add more image paths here
];
```

### 2. **Change the Love Letter**

In `script.js`, find `LOVE_LETTER`:

```javascript
const LOVE_LETTER = `Your custom love letter text here...`;
```

This text will appear with a beautiful typing animation.

### 3. **Edit Flip Cards**

In `script.js`, find `FLIP_CARDS_DATA`:

```javascript
const FLIP_CARDS_DATA = [
    { front: 'Front text', back: 'Back text that appears on flip' },
    // Add or edit more cards here
];
```

### 4. **Change Surprise Message**

In `script.js`, find `SURPRISE_MESSAGE`:

```javascript
const SURPRISE_MESSAGE = `Your surprise message here...`;
```

### 5. **Edit Floating Messages**

In `script.js`, find `FLOATING_MESSAGES`:

```javascript
const FLOATING_MESSAGES = [
    'I love you ❤️',
    'Your custom message',
    // Add more messages
];
```

### 6. **Update Background Image**

In `style.css`, find `#backgroundLayer`:

```css
#backgroundLayer {
    background: url('images/YOUR_IMAGE.jpg') no-repeat center center fixed;
}
```

Replace `YOUR_IMAGE.jpg` with your photo filename.

### 7. **Add Spotify Playlist**

In `index.html`, find the Spotify section and replace `PLAYLIST_ID`:

```html
<iframe src="https://open.spotify.com/embed/playlist/YOUR_PLAYLIST_ID"
```

To get your playlist ID:
- Go to Spotify, find your playlist
- Click "..." → "Share" → "Copy link to playlist"
- Extract the ID from the URL

### 8. **Change Colors (Optional)**

In `style.css`, update these color variables:

```css
/* Pink: #ff4d6d */
/* Purple: #9d4edd */
/* Dark bg: #0f0f1a */
```

Change these hex codes to your preferred colors throughout the CSS.

### 9. **Update Birthday Date**

In `script.js`, find `updateBirthdayCountdown()` and change:

```javascript
const birthdayDate = new Date('2026-03-27'); // Change to her birthday
```

Format: `'YYYY-MM-DD'`

---

## 🎵 Optional: Add Background Music

1. Save an MP3 file as `music/background.mp3`
2. The script will automatically play it on page load (low volume, looped)
3. User interaction can unmute if needed

---

## 📁 File Structure

```
📂 bday/
├── 📄 index.html (Main HTML structure)
├── 🎨 style.css (All styling & animations)
├── ⚙️ script.js (All interactive features)
├── 📂 images/ (Add your photos here)
└── 📂 music/ (Optional: add background.mp3)
```

---

## 💡 How It Works

- **HTML**: Clean, semantic structure with well-commented sections
- **CSS**: Dark romantic theme with:
  - Glassmorphism effects (blur + transparency)
  - Glowing text and shadows
  - Smooth animations and transitions
  - Fully responsive design
  
- **JavaScript**:
  - Typing animation for love letter
  - Flip card interactivity
  - Gallery with modal popup
  - Real-time counters
  - Heart animation on surprise button
  - Sound effects for interactions
  - Floating elements
  - Parallax effects

---

## 🎬 Browser Support

✅ Chrome/Chromium  
✅ Firefox  
✅ Safari  
✅ Edge  
✅ Mobile browsers

---

## 🔧 No Dependencies

- Pure HTML, CSS, JavaScript
- No frameworks needed
- No backend required
- Works completely offline (after loading)

---

## 💫 Tips for Best Experience

1. **Use high-quality images** - Larger images look better on the background
2. **Customize all text** - Make it personal with your own messages
3. **Test on mobile** - All animations are smooth on phones too
4. **Use in fullscreen** - Open at full screen for best visual impact
5. **Share the link** - Works great as an online gift!

---

## 🎁 Make It Special

This website is designed to be deeply personal. Here are ideas:

- Use photos from your favorite memories
- Write a real love letter in the letter section
- Create flip cards with inside jokes or special moments
- Add a Spotify playlist with your songs together
- Adjust colors to match her favorites
- Add more pages or sections as needed

---

## ✨ Customization Ideas

- Change the background image to a couple photo
- Add more flip cards with special memories
- Create a timeline of your relationship
- Add a guestbook or comment section
- Extend with additional pages (about us, timeline, etc.)
- Add confetti effects in other sections

---

## 📝 Notes

- All images should be in the `images/` folder
- Image paths in `script.js` should match: `'images/filename.jpg'`
- Keep file sizes reasonable for faster loading
- Test in multiple browsers for best results

---

## ❤️ Final Thoughts

This website is a canvas for your love story. Customize every detail to make it uniquely yours. The emotional impact comes from the personal touches you add—your photos, your words, your memories.

**Make it magical. Make it personal. Make it unforgettable.** 💖

---

*Built with ❤️ for someone special*