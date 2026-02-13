// ============================================
// FINAL PAGE - Valentine Response Handler
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initResponseButtons();
  createFloatingHearts();
});

// ============================================
// RESPONSE BUTTON HANDLERS
// ============================================
function initResponseButtons() {
  const yesBtn = document.querySelector('.yes-btn');
  const maybeBtn = document.querySelector('.maybe-btn');

  if (yesBtn) {
    yesBtn.addEventListener('click', handleYesResponse);
  }

  if (maybeBtn) {
    maybeBtn.addEventListener('click', handleMaybeResponse);
  }
}

// ============================================
// YES RESPONSE - CELEBRATION!
// ============================================
function handleYesResponse() {
  // Play click sound
  if (window.valentineGame && window.valentineGame.playClickSound) {
    window.valentineGame.playClickSound();
  }

  // Create celebration modal
  const modal = document.createElement('div');
  modal.className = 'celebration-modal';
  modal.innerHTML = `
    <div class="celebration-content fade-in">
      <div class="celebration-emoji">💕🎉💕</div>
      <h2 class="celebration-text">You've Made Me The Happiest!</h2>
      <p style="font-size: 1.5rem; color: var(--color-text-secondary); margin-top: 2rem;">
        This is just the beginning of our beautiful story together.
      </p>
      <p style="font-size: 1.2rem; color: var(--color-text-muted); margin-top: 1rem; font-style: italic;">
        Happy Valentine's Day, my love! 💝
      </p>
    </div>
  `;

  document.body.appendChild(modal);

  // Activate modal with animation
  setTimeout(() => {
    modal.classList.add('active');
  }, 10);

  // Launch confetti
  launchConfetti();

  // Close modal on click
  modal.addEventListener('click', () => {
    modal.style.opacity = '0';
    setTimeout(() => {
      modal.remove();
    }, 500);
  });
}

// ============================================
// MAYBE RESPONSE - PLAYFUL REACTION
// ============================================
function handleMaybeResponse() {
  // Play click sound
  if (window.valentineGame && window.valentineGame.playClickSound) {
    window.valentineGame.playClickSound();
  }

  const maybeBtn = document.querySelector('.maybe-btn');
  const originalText = maybeBtn.textContent;

  // Change button text playfully
  const messages = [
    "Pretty Please? 🥺",
    "I'll Wait Forever! ⏳",
    "Take Your Time 💕",
    "No Pressure! 😊",
    "But I Hope It's Yes! 💝"
  ];

  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  maybeBtn.textContent = randomMessage;

  // Reset after 3 seconds
  setTimeout(() => {
    maybeBtn.textContent = originalText;
  }, 3000);

  // Add a wobble effect
  maybeBtn.style.animation = 'wobble 0.5s ease';
  setTimeout(() => {
    maybeBtn.style.animation = '';
  }, 500);
}

// ============================================
// CONFETTI ANIMATION
// ============================================
function launchConfetti() {
  const colors = [
    '#ff6b9d',
    '#ff3864',
    '#ffd700',
    '#ff69b4',
    '#ff1493',
    '#ffc0cb'
  ];

  const confettiCount = 100;

  for (let i = 0; i < confettiCount; i++) {
    setTimeout(() => {
      createConfetti(colors);
    }, i * 30);
  }
}

function createConfetti(colors) {
  const confetti = document.createElement('div');
  confetti.className = 'confetti';

  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  const randomLeft = Math.random() * 100;
  const randomDelay = Math.random() * 0.5;
  const randomDuration = 2 + Math.random() * 2;

  confetti.style.cssText = `
    position: fixed;
    left: ${randomLeft}%;
    top: -10%;
    width: ${5 + Math.random() * 10}px;
    height: ${5 + Math.random() * 10}px;
    background: ${randomColor};
    border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
    animation: confettiFall ${randomDuration}s ease-out forwards;
    animation-delay: ${randomDelay}s;
    z-index: 10001;
  `;

  document.body.appendChild(confetti);

  setTimeout(() => {
    confetti.remove();
  }, (randomDuration + randomDelay) * 1000);
}

// ============================================
// FLOATING HEARTS BACKGROUND
// ============================================
function createFloatingHearts() {
  const background = document.createElement('div');
  background.className = 'final-background';

  for (let i = 0; i < 6; i++) {
    const heart = document.createElement('div');
    heart.className = 'final-heart';
    heart.textContent = '♥';
    background.appendChild(heart);
  }

  document.body.insertBefore(background, document.body.firstChild);
}

// ============================================
// ADD WOBBLE ANIMATION
// ============================================
const style = document.createElement('style');
style.textContent = `
  @keyframes wobble {
    0%, 100% { transform: rotate(0deg); }
    25% { transform: rotate(-10deg); }
    50% { transform: rotate(10deg); }
    75% { transform: rotate(-5deg); }
  }
`;
document.head.appendChild(style);
