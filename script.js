// Lightweight avatar behavior:
// - Randomized blink interval for natural feel
// - Reuses the same CSS class for both eyes

const leftEye = document.querySelector(".eye-left");
const rightEye = document.querySelector(".eye-right");

function blink() {
  if (!leftEye || !rightEye) return;
  leftEye.classList.add("blink");
  rightEye.classList.add("blink");

  window.setTimeout(() => {
    leftEye.classList.remove("blink");
    rightEye.classList.remove("blink");
  }, 130);
}

function loopBlink() {
  blink();
  const next = 2000 + Math.random() * 1800;
  window.setTimeout(loopBlink, next);
}

// Start after initial render.
window.setTimeout(loopBlink, 900);
