# 🎵 Music Setup Guide - Persistent Background Music

## ✨ The music now plays continuously across all pages!

Once you click play, the music will continue as you navigate through chapters. No need to click again! 🎉

---

## 📝 How to Add Your Music

### Step 1: Get Your Music File

**Option A: Use Your Own Song**
- Choose a romantic song (make sure you have rights to use it)
- Convert to MP3 format if needed
- Keep file size under 5MB for faster loading

**Option B: Free Royalty-Free Music Sources**
- [YouTube Audio Library](https://www.youtube.com/audiolibrary) - Free music
- [Pixabay Music](https://pixabay.com/music/) - Free, no attribution
- [Free Music Archive](https://freemusicarchive.org/) - Creative Commons
- [Incompetech](https://incompetech.com/) - Royalty-free music

**Recommended Romantic Songs (Royalty-Free):**
- "First Day" by Huma-Huma
- "Romantic" by TELL YOUR STORY music
- "Loving You" by tubebackr

---

### Step 2: Add the File

1. **Save your music file** as `background.mp3`

2. **Put it in this folder:**
   ```
   valentine-story-game/public/music/background.mp3
   ```

3. **That's it!** The code is already set up to use it.

---

## ✅ How It Works Now

### Before (Old Behavior):
- ❌ Click play on page 1
- ❌ Navigate to page 2
- ❌ Music stops, need to click again
- ❌ Repeat for every page

### After (New Behavior):
- ✅ Click play once
- ✅ Navigate to any page
- ✅ Music continues playing automatically!
- ✅ State is remembered even after refresh

---

## ⚙️ Customization Options

### Change the Filename

If your file isn't named `background.mp3`:

**Edit:** `public/js/main.js` (line 77)
```javascript
globalAudio = new Audio('/music/your-song-name.mp3');
```

---

### Adjust Volume

**Edit:** `public/js/main.js` (line 79)
```javascript
globalAudio.volume = 0.5; // Change this (0.0 to 1.0)
```

**Volume Guide:**
- `0.3` = 30% (quiet, romantic background)
- `0.5` = 50% (default, balanced)
- `0.7` = 70% (louder, more present)
- `1.0` = 100% (full volume)

---

### Change Music Per Chapter (Advanced)

Want different music for different chapters?

**Edit:** `public/js/main.js` (add after line 90)
```javascript
// Detect current page and change music
const currentPath = window.location.pathname;

if (currentPath === '/chapter-1') {
  globalAudio.src = '/music/chapter1.mp3';
} else if (currentPath === '/chapter-2') {
  globalAudio.src = '/music/chapter2.mp3';
} else if (currentPath === '/final') {
  globalAudio.src = '/music/romantic.mp3';
}
```

---

## 🎮 How to Use (User Experience)

### For You (Creator):
1. Add music file to `/public/music/`
2. Test the site
3. Click the music button (🎵)
4. Navigate through pages - music continues!

### For Your Valentine:
1. They visit your site
2. Click the floating music button (bottom right)
3. Button changes to 🎶 (playing)
4. Music plays throughout their entire journey
5. They can pause anytime by clicking again

---

## 🔧 Technical Details

### How Persistence Works:
- Uses `localStorage` to save play state
- When you navigate to a new page:
  1. Checks if music was playing
  2. Auto-resumes if it was
  3. Keeps same position (continuous playback)

### Browser Compatibility:
- ✅ Chrome/Edge - Full support
- ✅ Firefox - Full support  
- ✅ Safari - Full support (may require user click first)
- ✅ Mobile browsers - Works great!

**Note:** Some browsers block auto-play. If this happens, user just clicks once and then it works across all pages.

---

## 🆘 Troubleshooting

### Music doesn't play at all
**Problem:** File not found or wrong path

**Solution:**
1. Check file is in `/public/music/`
2. Check filename matches exactly (case-sensitive!)
3. Check browser console (F12) for errors

---

### Music stops between pages
**Problem:** Old cached version of the code

**Solution:**
1. Hard refresh browser: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. Clear browser cache
3. Make sure you're using the updated `main.js` file

---

### Music starts but then pauses
**Problem:** Browser auto-play policy

**Solution:**
- This is normal browser behavior for security
- User must interact with the page first (click the button)
- After first click, it will work continuously!

---

### Music is too loud/quiet
**Problem:** Volume setting

**Solution:**
Edit `public/js/main.js` line 79:
```javascript
globalAudio.volume = 0.3; // Try different values 0.0-1.0
```

---

## 💡 Pro Tips

1. **Choose the Right Song:**
   - Pick something meaningful to both of you
   - Not too loud or aggressive
   - Romantic but not cheesy
   - Instrumental works great (no distracting lyrics)

2. **File Size Matters:**
   - Keep under 5MB for fast loading
   - Use MP3 format (best compatibility)
   - Lower bitrate if needed (128kbps is fine)

3. **Test Before Sharing:**
   - Play through the entire website with music on
   - Check volume is comfortable
   - Test on mobile (different speakers!)

4. **Fade In/Out (Advanced):**
   Add this to `main.js` for smooth volume transitions:
   ```javascript
   // Fade in when music starts
   globalAudio.volume = 0;
   globalAudio.play();
   
   let fadeIn = setInterval(() => {
     if (globalAudio.volume < 0.5) {
       globalAudio.volume += 0.05;
     } else {
       clearInterval(fadeIn);
     }
   }, 100);
   ```

---

## 🎁 Music Suggestions for Valentine's

### Romantic Instrumental:
- "River Flows in You" - Yiruma
- "Kiss the Rain" - Yiruma  
- "Married Life" (from Up)
- Any classical piano pieces

### Modern Romantic:
- "A Thousand Years" - Piano Guys (instrumental)
- Lo-fi beats (search "romantic lo-fi")
- Acoustic guitar versions of popular songs

### Upbeat & Happy:
- "Can't Help Falling in Love" (instrumental)
- Jazz standards (instrumental versions)
- Bossa nova music

---

## ✅ Quick Checklist

Before deploying:

- [ ] Music file added to `/public/music/`
- [ ] File is named `background.mp3` (or updated in code)
- [ ] Tested clicking play button
- [ ] Navigated between pages (music continues!)
- [ ] Volume is comfortable (not too loud)
- [ ] Tested on mobile device
- [ ] File size is reasonable (< 5MB)

---

**Your persistent background music is ready! 🎵💕**

Once your Valentine clicks play, the music will accompany them through your entire love story!

Made with 💖
