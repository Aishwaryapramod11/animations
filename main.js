// Keyframes and timings from MDN Sequencing Animations
const aliceTumbling = [
  { transform: 'rotate(0) scale(1)' },
  { transform: 'rotate(360deg) scale(0)' }
];

const aliceTiming = {
  duration: 2000,
  iterations: 1,
  fill: 'forwards'
};

// Select DOM elements
const alice1 = document.querySelector("#alice1");
const alice2 = document.querySelector("#alice2");
const alice3 = document.querySelector("#alice3");
const startBtn = document.querySelector("#start-btn");
const statusText = document.querySelector("#status-text");
const canvasCard = document.querySelector(".canvas-card");

// Reset state helper
function resetAnimations() {
  alice1.style.transform = '';
  alice2.style.transform = '';
  alice3.style.transform = '';
}

// Sequence animations sequentially using async/await and promise-finished property
async function playAnimationSequence() {
  // Lock button and set active styles
  startBtn.disabled = true;
  startBtn.textContent = "Animating...";
  canvasCard.classList.add("animating-active");
  statusText.className = "status-message animating";
  
  // Clear any existing animated states
  resetAnimations();

  try {
    // 1. Animate Alice 1 and await completion
    statusText.textContent = "Animating Alice 1...";
    const anim1 = alice1.animate(aliceTumbling, aliceTiming);
    await anim1.finished;

    // 2. Animate Alice 2 and await completion
    statusText.textContent = "Animating Alice 2...";
    const anim2 = alice2.animate(aliceTumbling, aliceTiming);
    await anim2.finished;

    // 3. Animate Alice 3 and await completion
    statusText.textContent = "Animating Alice 3...";
    const anim3 = alice3.animate(aliceTumbling, aliceTiming);
    await anim3.finished;

    // Set completion state
    statusText.className = "status-message completed";
    statusText.textContent = "Sequence Completed!";
  } catch (error) {
    console.error("Animation sequence error:", error);
    statusText.className = "status-message";
    statusText.textContent = "Error playing sequence";
    resetAnimations();
  } finally {
    // Unlock button for re-play
    canvasCard.classList.remove("animating-active");
    startBtn.disabled = false;
    startBtn.textContent = "Play Again";
  }
}

// Bind click event
startBtn.addEventListener("click", playAnimationSequence);
