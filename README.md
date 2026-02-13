# 💕 Valentine Story Game

A romantic, interactive Valentine's Day website that feels like playing a love story game. Built with Express.js, featuring smooth scroll animations, beautiful design, and heartfelt content.

![Valentine Story Game](https://img.shields.io/badge/Made%20with-Love-ff69b4?style=for-the-badge&logo=heart)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?style=for-the-badge&logo=node.js)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

---

## ✨ Features

### 🎮 Game-Like Experience
- **Story-Driven Navigation**: Each route is a chapter in your love story
- **Smooth Scroll Animations**: Fade-in, slide-up, and zoom effects
- **Progress Indicator**: Visual scroll progress bar
- **Interactive Elements**: Floating hearts, sparkles, and parallax effects

### 💌 Content Types
- **Love Letters**: Beautiful, formatted letters with decorative elements
- **Photo Gallery**: Grid-based memory showcase with placeholders
- **Valentine Reveal**: Final page with interactive "Will you be my Valentine?" prompt
- **Celebration Effects**: Confetti and animations on user interaction

### 🎨 Visual Design
- **Dark Romantic Theme**: Soft pinks, reds, and golds on dark backgrounds
- **Elegant Typography**: Google Fonts (Cormorant Garamond, Josefin Sans, Raleway)
- **Gradient Effects**: Beautiful color transitions and glows
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop

### 🎵 Interactive Features
- **Music Toggle**: Background music control (ready for your audio files)
- **Sound Effects**: Subtle click sounds using Web Audio API
- **Cursor Trail**: Heart-shaped cursor trail on desktop
- **Loading Screen**: Animated heart loading indicator

---

## 📁 Project Structure

```
valentine-story-game/
├── server.js                 # Express server & routes
├── package.json             # Dependencies & scripts
├── README.md                # This file
│
├── public/                  # Static assets
│   ├── css/
│   │   ├── main.css        # Core styles & variables
│   │   ├── landing.css     # Landing page styles
│   │   ├── chapters.css    # Chapter/letter styles
│   │   └── final.css       # Final page styles
│   │
│   ├── js/
│   │   ├── main.js         # Core JavaScript & animations
│   │   └── final.js        # Final page interactions
│   │
│   ├── images/             # Your photos go here
│   │   └── (empty - add your images)
│   │
│   └── music/              # Background music (optional)
│       └── (empty - add your audio files)
│
└── views/                   # EJS templates
    ├── landing.ejs         # Homepage
    ├── chapter-1.ejs       # First love letter
    ├── chapter-2.ejs       # Photo gallery
    ├── chapter-3.ejs       # Emotional letter
    ├── final.ejs           # Valentine reveal
    └── 404.ejs             # Error page
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. **Navigate to the project directory**
   ```bash
   cd valentine-story-game
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

### Development Mode

For auto-restart on file changes:
```bash
npm run dev
```

---

## 🎨 Customization Guide

### 1. Changing Text Content

#### Edit Love Letters
Open `server.js` and modify the letter content in each route:

```javascript
// Example: Chapter 1
app.get('/chapter-1', (req, res) => {
  res.render('chapter-1', {
    letter: {
      greeting: 'My Dearest Love,',  // Change this
      content: [
        'Your custom paragraph 1...',  // Add your text
        'Your custom paragraph 2...',
        // Add more paragraphs as needed
      ],
      closing: 'Forever yours,',
      signature: 'Your Name'
    }
  });
});
```

#### Edit Photo Gallery Captions
In the `/chapter-2` route:

```javascript
memories: [
  {
    id: 1,
    caption: 'Your Caption',         // Change this
    description: 'Your description'  // Change this
  },
  // Add more memories...
]
```

### 2. Adding Photos

1. Place your images in `/public/images/`
2. Name them: `photo-1.jpg`, `photo-2.jpg`, etc.
3. Update the CSS to display them:

In `/public/css/chapters.css`, modify `.photo-placeholder`:

```css
.photo-placeholder {
  background: url('/images/photo-1.jpg') center/cover;
  /* Remove the gradient if using real photos */
}
```

Or update each card individually in the EJS template.

### 3. Changing Colors

Edit CSS variables in `/public/css/main.css`:

```css
:root {
  --color-accent-pink: #ff6b9d;    /* Change to your color */
  --color-accent-red: #ff3864;     /* Change to your color */
  --color-accent-gold: #ffd700;    /* Change to your color */
  /* ... more colors */
}
```

### 4. Adding Background Music

**Music now persists across page navigation!** 🎵

1. **Add your audio file** to `/public/music/`
   - Name it: `background.mp3` (or update the filename in step 2)
   - Recommended format: MP3
   - Keep file size reasonable (< 5MB for faster loading)

2. **The code is already ready!** Just add your music file and it will work automatically.
   - Music state is saved (plays continuously across pages)
   - Auto-resumes when navigating between chapters
   - Volume set to 50% by default

3. **Optional: Change the music file name**
   
   If your file isn't named `background.mp3`, edit line 77 in `/public/js/main.js`:
   ```javascript
   globalAudio = new Audio('/music/your-song.mp3'); // Change filename here
   ```

4. **Optional: Adjust volume**
   
   Change line 79 in `/public/js/main.js`:
   ```javascript
   globalAudio.volume = 0.3; // 0.0 to 1.0 (30% volume)
   ```

**Note:** Some browsers block auto-play. If music doesn't start automatically, the user just needs to click the music button once, then it will continue playing as they navigate through chapters!

### 5. Customizing Fonts

Change fonts in `/public/css/main.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');

:root {
  --font-display: 'Your Font', serif;
  --font-body: 'Your Font', sans-serif;
}
```

---

## 🎯 Routes Overview

| Route | Description | Content Type |
|-------|-------------|--------------|
| `/` | Landing page | Start screen with animated title |
| `/chapter-1` | First chapter | Love letter about first meeting |
| `/chapter-2` | Second chapter | Photo gallery of memories |
| `/chapter-3` | Third chapter | Emotional love letter |
| `/final` | Final chapter | Valentine's Day question |
| `*` | 404 | Error page with heart theme |

---

## 💡 Advanced Customization

### Adding New Chapters

1. Create route in `server.js`:
```javascript
app.get('/chapter-4', (req, res) => {
  res.render('chapter-4', {
    title: 'Chapter 4: Your Title',
    pageClass: 'chapter-4-page',
    // Your data here
  });
});
```

2. Create EJS template in `/views/chapter-4.ejs`
3. Update navigation links

### Custom Animations

Add new animations in `/public/css/main.css`:

```css
@keyframes yourAnimation {
  from { /* start state */ }
  to { /* end state */ }
}

.your-element {
  animation: yourAnimation 2s ease-in-out;
}
```

### Interactive Elements

Add JavaScript in `/public/js/main.js`:

```javascript
document.querySelector('.your-button').addEventListener('click', () => {
  // Your custom interaction
});
```

---

## 📱 Responsive Design

The website is fully responsive with breakpoints at:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

Test on different devices to ensure everything looks perfect!

---

## 🎁 Tips for Best Results

### For the Best Experience:
1. **Add Real Photos**: Replace placeholders with your actual memories
2. **Personalize Text**: Make the letters truly yours
3. **Choose Music**: Add a meaningful song as background music
4. **Test Scrolling**: Ensure animations feel smooth on your device
5. **Preview on Mobile**: Most people view on phones!

### Content Writing Tips:
- **Be Specific**: Mention actual moments and details
- **Show Emotion**: Don't hold back your feelings
- **Keep It Real**: Authenticity > perfection
- **Vary Length**: Mix short and long paragraphs
- **End Strong**: Make the final page memorable

---

## 🐛 Troubleshooting

### Server won't start
```bash
# Make sure dependencies are installed
npm install

# Check if port 3000 is available
# Change PORT in server.js if needed
```

### Animations not working
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser console for errors (F12)
- Ensure JavaScript files are loading

### Images not showing
- Check file paths are correct
- Images must be in `/public/images/`
- File names are case-sensitive

---

## 📜 License

MIT License - Feel free to use this for your own romantic projects! ❤️

---

## 🌟 Credits

**Created with Love**

- **Fonts**: Google Fonts (Cormorant Garamond, Josefin Sans, Raleway)
- **Icons**: Unicode emojis ❤️ 💕 🌹
- **Built with**: Node.js, Express.js, EJS

---

## 💝 Final Notes

This is more than just a website—it's a digital love letter. Take your time customizing it, make it truly yours, and most importantly, speak from the heart.

**Happy Valentine's Day!** 💕

---

## 🤝 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Review the code comments for guidance
3. Test in different browsers

Made with 💖 for spreading love
