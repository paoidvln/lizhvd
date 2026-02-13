// ============================================
// VALENTINE STORY GAME - Main JavaScript
// ============================================
// Handles scroll animations, music toggle,
// progress tracking, and interactive elements
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initMusicModal(); // Initialize modal first!
  initScrollAnimations();
  initScrollProgress();
  initMusicToggle();
  initLoadingScreen();
  addSparkles();
  smoothScroll();
});

// ============================================
// SCROLL-TRIGGERED ANIMATIONS
// ============================================
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll(
    '.fade-in, .fade-in-left, .fade-in-right, .zoom-in'
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    }
  );

  animatedElements.forEach((element) => {
    observer.observe(element);
  });
}

// ============================================
// SCROLL PROGRESS INDICATOR
// ============================================
function initScrollProgress() {
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.scrollY;
    const progress = (scrolled / documentHeight) * 100;

    progressBar.style.width = `${progress}%`;
  });
}

// ============================================
// MUSIC TOGGLE FUNCTIONALITY (PERSISTENT)
// ============================================
// Global audio object to persist across page loads
let globalAudio = null;
let timeSaverInterval = null;

function initMusicToggle() {
  const musicButton = document.createElement('button');
  musicButton.className = 'music-toggle';
  musicButton.innerHTML = '🎵';
  musicButton.setAttribute('aria-label', 'Toggle background music');
  document.body.appendChild(musicButton);
  

  // Create audio element ONLY ONCE
  if (!globalAudio) {
    globalAudio = new Audio('/music/background.mp3');
    globalAudio.loop = true;
    globalAudio.volume = 0.8;

    // Restore saved time
    const savedTime = localStorage.getItem('valentineMusicTime');
    if (savedTime) {
      globalAudio.currentTime = parseFloat(savedTime);
    }
  }

  // Restore play state
  let isPlaying = localStorage.getItem('valentineMusicPlaying') === 'true';

  if (isPlaying) {
    musicButton.classList.add('playing');
    musicButton.innerHTML = '🎶';

    globalAudio.play().catch(() => {
      isPlaying = false;
      localStorage.setItem('valentineMusicPlaying', 'false');
      musicButton.classList.remove('playing');
      musicButton.innerHTML = '🎵';
    });
  }

  // Save current time every second
  if (!timeSaverInterval) {
    timeSaverInterval = setInterval(() => {
      if (globalAudio && !globalAudio.paused) {
        localStorage.setItem(
          'valentineMusicTime',
          globalAudio.currentTime
        );
      }
    }, 1000);
  }

  musicButton.addEventListener('click', () => {
    if (globalAudio.paused) {
      globalAudio.play();
      musicButton.classList.add('playing');
      musicButton.innerHTML = '🎶';
      localStorage.setItem('valentineMusicPlaying', 'true');
    } else {
      globalAudio.pause();
      musicButton.classList.remove('playing');
      musicButton.innerHTML = '🎵';
      localStorage.setItem('valentineMusicPlaying', 'false');
    }
    // Hide the music hint if it exists
const musicHint = document.getElementById('musicHint');
if (musicHint) {
  musicHint.style.opacity = '0';
  setTimeout(() => musicHint.remove(), 500);
}

    playClickSound();
  });
}

// Optional: volume control
function setMusicVolume(volume) {
  if (globalAudio) {
    globalAudio.volume = Math.max(0, Math.min(1, volume));
  }
}


// ============================================
// LOADING SCREEN
// ============================================
function initLoadingScreen() {
  const loadingScreen = document.createElement('div');
  loadingScreen.className = 'loading-screen';
  loadingScreen.innerHTML = '<div class="loading-heart">💕</div>';
  document.body.appendChild(loadingScreen);

  window.addEventListener('load', () => {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
      setTimeout(() => {
        loadingScreen.remove();
      }, 500);
    }, 1000);
  });
}

// ============================================
// MUSIC INSTRUCTION MODAL
// ============================================
function initMusicModal() {
  const modal = document.getElementById('musicModal');
  const understoodBtn = document.getElementById('understoodBtn');
  const skipBtn = document.getElementById('skipBtn');
  
  if (!modal) return; // Only runs on landing page
  
  // Check if user has seen the modal before
  const hasSeenModal = localStorage.getItem('valentineSeenMusicModal');
  
  if (hasSeenModal === 'true') {
    // User has seen it before, hide immediately
    modal.classList.add('hidden');
    return;
  }
  
  // "I Understand" button - closes modal and remembers
  understoodBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
    localStorage.setItem('valentineSeenMusicModal', 'true');
    
    // Auto-click music button if it exists
    setTimeout(() => {
      const musicButton = document.querySelector('.music-toggle');
      if (musicButton && !musicButton.classList.contains('playing')) {
        musicButton.click();
      }
    }, 300);
  });
  
  // "Skip" button - just closes modal
  skipBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
    localStorage.setItem('valentineSeenMusicModal', 'true');
  });
  
  // Close modal if user clicks outside
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.add('hidden');
      localStorage.setItem('valentineSeenMusicModal', 'true');
    }
  });
}

// ============================================
// SPARKLE EFFECT
// ============================================
function addSparkles() {
  const sparkleContainer = document.createElement('div');
  sparkleContainer.style.position = 'fixed';
  sparkleContainer.style.top = '0';
  sparkleContainer.style.left = '0';
  sparkleContainer.style.width = '100%';
  sparkleContainer.style.height = '100%';
  sparkleContainer.style.pointerEvents = 'none';
  sparkleContainer.style.zIndex = '9999';
  document.body.appendChild(sparkleContainer);

  function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.animationDelay = `${Math.random() * 3}s`;

    sparkleContainer.appendChild(sparkle);

    setTimeout(() => {
      sparkle.remove();
    }, 3000);
  }

  // Create sparkles periodically
  setInterval(createSparkle, 500);
}

// ============================================
// SMOOTH SCROLL FOR NAVIGATION
// ============================================
function smoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));

      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    });
  });
}

// ============================================
// SOUND EFFECTS
// ============================================
function playClickSound() {
  // Create a simple beep sound using Web Audio API
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.value = 800;
  oscillator.type = 'sine';

  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(
    0.01,
    audioContext.currentTime + 0.1
  );

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.1);
}

// ============================================
// PARALLAX EFFECT FOR BACKGROUNDS
// ============================================
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll('.parallax');

  parallaxElements.forEach((element) => {
    const speed = element.dataset.speed || 0.5;
    element.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// ============================================
// CURSOR TRAIL EFFECT (Optional Enhancement)
// ============================================
let cursorTrail = [];
const maxTrailLength = 20;

document.addEventListener('mousemove', (e) => {
  // Only on larger screens
  if (window.innerWidth < 768) return;

  const trail = document.createElement('div');
  trail.className = 'cursor-heart';
  trail.style.cssText = `
    position: fixed;
    left: ${e.clientX}px;
    top: ${e.clientY}px;
    pointer-events: none;
    font-size: 12px;
    color: rgba(255, 107, 157, 0.6);
    z-index: 9998;
    transition: all 0.5s ease;
  `;
  trail.textContent = '♥';

  document.body.appendChild(trail);
  cursorTrail.push(trail);

  if (cursorTrail.length > maxTrailLength) {
    const oldest = cursorTrail.shift();
    oldest.remove();
  }

  setTimeout(() => {
    trail.style.opacity = '0';
    trail.style.transform = 'translateY(-20px) scale(0.5)';
  }, 50);

  setTimeout(() => {
    trail.remove();
  }, 550);
});

// ============================================
// PHOTO GALLERY MODAL (for Chapter 2)
// ============================================
function initPhotoGallery() {
  const photoCards = document.querySelectorAll('.photo-card');

  photoCards.forEach((card, index) => {
    card.addEventListener('click', () => {
      // Create modal
      const modal = document.createElement('div');
      modal.className = 'photo-modal';
      modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        cursor: pointer;
      `;

      const modalContent = card.cloneNode(true);
      modalContent.style.transform = 'scale(1.5)';
      modalContent.style.maxWidth = '800px';
      modalContent.style.cursor = 'default';

      modal.appendChild(modalContent);
      document.body.appendChild(modal);

      // Fade in
      setTimeout(() => {
        modal.style.opacity = '1';
      }, 10);

      // Close on click
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.style.opacity = '0';
          setTimeout(() => modal.remove(), 300);
        }
      });

      // Play a subtle sound
      playClickSound();
    });
  });
}

// Initialize photo gallery if on chapter 2
if (document.querySelector('.photo-gallery')) {
  initPhotoGallery();
}

// ============================================
// EXPORT FUNCTIONS FOR OTHER PAGES
// ============================================
window.valentineGame = {
  playClickSound,
  initPhotoGallery,
};
