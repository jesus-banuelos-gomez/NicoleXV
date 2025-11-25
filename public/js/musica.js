const music = document.getElementById("bgMusic");
const musicIcon = document.getElementById("musicIcon");
const msg = document.getElementById("musicMsg");

// Reproducir / pausar música y ocultar mensaje
musicIcon.addEventListener("click", () => {
  if (music.muted) {
    music.muted = false;
    music.play();
    musicIcon.classList.add("active-music");
  } else {
    music.muted = true;
    music.pause();
    musicIcon.classList.remove("active-music");
  }

  // Ocultar el mensaje al primer click
  msg.classList.add("hidden");
});
