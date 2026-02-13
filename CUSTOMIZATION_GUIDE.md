# 🎨 Quick Customization Guide

This guide helps you personalize your Valentine Story Game **without touching complex code**.

---

## 📝 Step 1: Edit Your Love Story Text

### File to Edit: `server.js`

Open `server.js` and look for these sections:

### Chapter 1 - First Love Letter
Find this section (around line 40):
```javascript
letter: {
  greeting: 'My Dearest Love,',           // ← EDIT THIS
  content: [
    'First paragraph here...',             // ← EDIT THESE
    'Second paragraph here...',
    'Third paragraph here...',
  ],
  closing: 'Forever yours,',               // ← EDIT THIS
  signature: 'Your Valentine'              // ← EDIT THIS
}
```

### Chapter 2 - Photo Gallery Captions
Find this section (around line 55):
```javascript
memories: [
  {
    caption: 'Our first adventure together',      // ← EDIT THIS
    description: 'The day we got lost...'         // ← EDIT THIS
  },
  // Copy and paste this block to add more photos!
]
```

### Chapter 3 - Emotional Letter
Find this section (around line 95):
```javascript
letter: {
  greeting: 'To My Heart,',                // ← EDIT THIS
  content: [
    'Your heartfelt message 1...',         // ← EDIT THESE
    'Your heartfelt message 2...',
  ],
  closing: 'With all my love,',            // ← EDIT THIS
  signature: 'Always and Forever'          // ← EDIT THIS
}
```

### Final Page - Valentine Question
Find this section (around line 115):
```javascript
message: {
  mainText: 'Will You Be My Valentine?',   // ← EDIT THIS
  subText: 'Today. Tomorrow. Always.',     // ← EDIT THIS
  promise: [
    'I promise to love you...',            // ← EDIT THESE
    'To choose you every day...',
  ]
}
```

---

## 🖼️ Step 2: Add Your Photos

### Quick Method (6 photos):

1. **Prepare your photos**:
   - Name them: `photo-1.jpg`, `photo-2.jpg`, ... `photo-6.jpg`
   - Recommended size: 800x600 pixels or similar
   - Format: JPG, PNG, or WEBP

2. **Put them in this folder**:
   ```
   valentine-story-game/public/images/
   ```

3. **Update the template** (`views/chapter-2.ejs`):
   
   Replace this section (around line 30):
   ```html
   <div class="photo-placeholder">
     <span>📷</span>
   </div>
   ```
   
   With this:
   ```html
   <div class="photo-placeholder">
     <img src="/images/photo-<%= memory.id %>.jpg" 
          alt="<%= memory.caption %>" 
          style="width: 100%; height: 100%; object-fit: cover;">
   </div>
   ```

---

## 🎨 Step 3: Change Colors

### File to Edit: `public/css/main.css`

Find these lines (around line 15) and change the colors:

```css
:root {
  /* CHANGE THESE COLORS */
  --color-accent-pink: #ff6b9d;     /* Main pink color */
  --color-accent-red: #ff3864;      /* Accent red color */
  --color-accent-gold: #ffd700;     /* Gold highlights */
  
  /* Or try these alternatives: */
  /* Purple theme:
  --color-accent-pink: #9d4edd;
  --color-accent-red: #7209b7;
  --color-accent-gold: #f72585;
  */
  
  /* Blue theme:
  --color-accent-pink: #4cc9f0;
  --color-accent-red: #4361ee;
  --color-accent-gold: #7209b7;
  */
}
```

**💡 Tip**: Use a [color picker tool](https://www.google.com/search?q=color+picker) to find colors you like!

---

## 🎵 Step 4: Add Background Music

1. **Get your song**:
   - Use a romantic song (make sure you have rights to use it)
   - Format: MP3 (recommended)
   - Keep file size reasonable (< 5MB)

2. **Add the file**:
   - Name it: `background.mp3`
   - Put it in: `valentine-story-game/public/music/`

3. **Enable music** in `public/js/main.js`:
   
   Find this line (around line 50):
   ```javascript
   // const audio = new Audio('/music/background.mp3');
   ```
   
   Remove the `//` to uncomment:
   ```javascript
   const audio = new Audio('/music/background.mp3');
   ```
   
   Then uncomment these lines (around line 60):
   ```javascript
   // if (isPlaying) {
   //   audio.play();
   // } else {
   //   audio.pause();
   // }
   ```
   
   Remove all `//`:
   ```javascript
   if (isPlaying) {
     audio.play();
   } else {
     audio.pause();
   }
   ```

---

## ✏️ Step 5: Change Main Title

### File to Edit: `views/landing.ejs`

Find this line (around line 25):
```html
<h1 class="landing-title">Our Love Story</h1>
```

Change to:
```html
<h1 class="landing-title">Your Title Here</h1>
```

And this line:
```html
<p class="landing-subtitle">A Journey of Hearts</p>
```

Change to:
```html
<p class="landing-subtitle">Your Subtitle Here</p>
```

---

## 🔤 Step 6: Change Fonts (Optional)

### File to Edit: `public/css/main.css`

1. **Find fonts you like**:
   - Visit [Google Fonts](https://fonts.google.com/)
   - Browse and select fonts
   - Copy the import code

2. **Replace the import** (around line 40):
   ```css
   @import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');
   ```

3. **Update font variables** (around line 20):
   ```css
   :root {
     --font-display: 'Your Display Font', serif;
     --font-body: 'Your Body Font', sans-serif;
   }
   ```

---

## 📱 Step 7: Preview Your Changes

1. **Save all files** (Ctrl+S or Cmd+S)
2. **Restart the server**:
   ```bash
   # Press Ctrl+C to stop
   npm start
   ```
3. **Refresh your browser** (Ctrl+R or Cmd+R)

---

## ✅ Checklist

Before sharing with your Valentine, make sure:

- [ ] All text is personalized
- [ ] Photos are added (or placeholders look intentional)
- [ ] Colors match your preferences
- [ ] Music plays correctly (if added)
- [ ] Test on your phone (most people view on mobile!)
- [ ] Navigation works between all pages
- [ ] No spelling errors 😊

---

## 🆘 Common Issues

### **Photos don't show up**
- Check file names match exactly (case-sensitive!)
- Make sure photos are in `/public/images/`
- Try using `.jpg` instead of `.jpeg`

### **Colors look weird**
- Make sure color codes start with `#`
- Use 6-character hex codes: `#ff6b9d`

### **Music doesn't play**
- Check browser console (F12) for errors
- Some browsers block autoplay - user must click music button
- Make sure file path is correct: `/music/background.mp3`

### **Changes don't show**
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache
- Restart the server

---

## 💡 Pro Tips

1. **Write from the heart** - Authenticity > perfection
2. **Use high-quality photos** - They're worth the extra effort
3. **Test the scroll** - Make sure animations feel smooth
4. **Preview on mobile** - Most people will view it there
5. **Add personal touches** - Inside jokes, special dates, etc.

---

## 🎁 You're All Set!

Your personalized Valentine Story Game is ready to share! 💕

**Need more help?** Check the main README.md for advanced customization options.

Made with 💖
