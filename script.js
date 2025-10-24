// ---------- Target wedding date ----------
const targetDate = new Date("November 23, 2025 13:11:00").getTime();

// ---------- Countdown function ----------
function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance <= 0) {
    document.getElementById("countdown").innerHTML =
      "<div class='message'>💍 विवाह सोहळा सुरू झाला आहे!</div>"; // Added a div for styling the message
    clearInterval(countdownInterval);
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((distance % (1000 * 60)) / 1000);

  // Update numbers with pop effect
  updateNumber("days", days);
  updateNumber("hours", hours);
  updateNumber("mins", mins);
  updateNumber("secs", secs);
}

// ---------- Function to update number with bounce & color pop ----------
function updateNumber(id, value) {
  const el = document.getElementById(id);

  // Only update if the value has changed to prevent unnecessary animation
  if (el.textContent == value) return;

  el.textContent = value;

  // Bounce animation
  el.style.transform = "scale(1.2)"; // Slightly reduced bounce for subtlety
  el.style.transition = "transform 0.2s ease-out, background-color 0.2s ease-out"; // Faster transition

  // Flash color effect on the parent box
  const box = el.parentElement;
  const originalColor = getComputedStyle(box).getPropertyValue("background-color");
  const flashColors = ["#ffd700", "#ff6347", "#add8e6", "#90ee90", "#ffb6c1"]; // Gold, Tomato, Light Blue, Light Green, Light Pink
  const randomColor = flashColors[Math.floor(Math.random() * flashColors.length)];
  box.style.backgroundColor = randomColor;

  setTimeout(() => {
    el.style.transform = "scale(1)";
    box.style.backgroundColor = "var(--color-background)"; // Revert to CSS variable for consistency
  }, 200); // Shorter timeout to match faster transition
}

// ---------- Run countdown every second ----------
const countdownInterval = setInterval(updateCountdown, 1000);

// Initial call to display countdown immediately
updateCountdown();

// ---------- Music toggle ----------
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

// Auto-play and show pause button if user has interacted before (browser policy dependent)
document.addEventListener("DOMContentLoaded", () => {
  // Attempt to play music on user interaction
  const attemptAutoPlay = () => {
    music
      .play()
      .then(() => {
        musicBtn.textContent = "🔊";
        document.removeEventListener("click", attemptAutoPlay); // Remove listener after successful play
      })
      .catch((e) => {
        console.log("Autoplay prevented or failed:", e);
        musicBtn.textContent = "🎵"; // Keep pause icon if autoplay fails
      });
  };

  // Add a listener to attempt autoplay on first click anywhere on the page
  document.addEventListener("click", attemptAutoPlay, { once: true });

  // Fallback if music does not start initially
  if (music.paused) {
    musicBtn.textContent = "🎵";
  } else {
    musicBtn.textContent = "🔊";
  }
});

musicBtn.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    musicBtn.textContent = "🔊";
  } else {
    music.pause();
    musicBtn.textContent = "🎵";
  }
});
