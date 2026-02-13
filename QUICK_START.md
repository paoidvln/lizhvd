# ⚡ Valentine Story Game - Quick Start

## 🚀 Get Running in 3 Minutes

### Step 1: Install (30 seconds)
```bash
cd valentine-story-game
npm install
```

### Step 2: Start (5 seconds)
```bash
npm start
```

### Step 3: Open Browser (5 seconds)
```
http://localhost:3000
```

**✅ Done! Your Valentine website is running!**

---

## 🎨 Customize in 5 Minutes

### 1. Edit Your Love Story
**File**: `server.js`

Find and replace these sections:

**Chapter 1** (line ~40):
```javascript
'Your first paragraph here...',
'Your second paragraph here...',
```

**Chapter 2** (line ~60):
```javascript
caption: 'Your memory caption',
description: 'Your memory description'
```

**Chapter 3** (line ~95):
```javascript
'Your heartfelt message 1...',
'Your heartfelt message 2...',
```

**Final Page** (line ~115):
```javascript
mainText: 'Your question here?',
```

### 2. Add Photos (Optional)
- Put 6 photos in `/public/images/`
- Name them: `photo-1.jpg`, `photo-2.jpg`, etc.

### 3. Change Colors (Optional)
**File**: `public/css/main.css` (line ~15)
```css
--color-accent-pink: #your-color;
--color-accent-red: #your-color;
```

**Save all files → Refresh browser** 🎉

---

## 🎯 What You Get

### 📄 6 Pages
1. **Landing** - "Start Game" screen
2. **Chapter 1** - First love letter
3. **Chapter 2** - Photo gallery (6 memories)
4. **Chapter 3** - Emotional letter
5. **Final** - "Will you be my Valentine?" with confetti
6. **404** - Error page

### 🎨 Features
- ✨ Smooth scroll animations
- 💕 Floating hearts background
- 🎵 Music toggle (add your song)
- 📱 Mobile-friendly
- 🎊 Confetti on "Yes" click
- 🌈 Beautiful pink/red theme

---

## 📝 File Cheat Sheet

| Want to Change... | Edit This File | Line |
|------------------|----------------|------|
| Love letter text | `server.js` | 40-130 |
| Colors | `public/css/main.css` | 15-30 |
| Fonts | `public/css/main.css` | 42 |
| Photos | `public/images/` | - |
| Music | `public/js/main.js` | 50 |
| Main title | `views/landing.ejs` | 25 |

---

## 🆘 Quick Fixes

### Not Working?
```bash
# Restart server
Ctrl+C
npm start

# Hard refresh browser
Ctrl+Shift+R  (Windows)
Cmd+Shift+R   (Mac)
```

### Port Conflict?
**File**: `server.js` (line 5)
```javascript
const PORT = 3001; // Change to any number
```

### Photos Not Showing?
- Check files are in `/public/images/`
- Names must be exact: `photo-1.jpg`
- Update `views/chapter-2.ejs` to use real images

---

## 💡 Pro Tips

1. **Mobile First**: Test on your phone - most people view there!
2. **Heart Over Code**: Perfect content > perfect code
3. **Test Before Sharing**: Click through all pages
4. **Add Music**: Makes it extra special
5. **Personal Photos**: Replace those placeholders!

---

## 📱 Share Your Creation

### Option 1: Send Link (if deployed)
```
Hey! I made something special for you 💕
[your-deployed-url]
```

### Option 2: Screen Recording
Record yourself clicking through and send the video

### Option 3: Show in Person
Best option! Watch their reaction 😊

---

## 🎁 Next Steps

1. ✅ Run the website
2. 📝 Customize the text
3. 📸 Add your photos
4. 🎨 Pick your colors
5. 🎵 Add music (optional)
6. 📱 Test on phone
7. 💕 Share with your Valentine!

---

## 📚 Need More Help?

- **Easy Guide**: Read `CUSTOMIZATION_GUIDE.md`
- **Complete Docs**: Read `README.md`
- **All Features**: Read `FEATURES.md`

---

**That's it! You're ready to create something special! 💕**

Made with ❤️
