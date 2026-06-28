const birthday = new Date("2026-07-02T00:00:00+01:00");
const countdown = document.querySelector("#countdown");

function updateCountdown() {
  if (!countdown) return;

  const now = new Date();
  const difference = birthday.getTime() - now.getTime();
  const birthdayEnd = new Date("2026-07-03T00:00:00+01:00").getTime();

  if (now.getTime() >= birthday.getTime() && now.getTime() < birthdayEnd) {
    countdown.className = "countdown is-today";
    countdown.textContent = "Aujourd’hui, c’est ton jour ♡";
    return;
  }

  if (difference <= 0) {
    countdown.className = "countdown is-today";
    countdown.textContent = "Notre histoire continue ♡";
    return;
  }

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference % 86400000) / 3600000);
  const minutes = Math.floor((difference % 3600000) / 60000);

  document.querySelector("#days").textContent = String(days).padStart(2, "0");
  document.querySelector("#hours").textContent = String(hours).padStart(2, "0");
  document.querySelector("#minutes").textContent = String(minutes).padStart(2, "0");
}

updateCountdown();
if (countdown) window.setInterval(updateCountdown, 30000);

document.querySelectorAll("a[href$='.html']").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    document.body.classList.add("is-leaving");
    window.setTimeout(() => {
      window.location.href = link.href;
    }, 220);
  });
});

document.querySelectorAll("video").forEach((video) => {
  video.addEventListener("play", () => {
    document.querySelectorAll("video").forEach((otherVideo) => {
      if (otherVideo !== video) otherVideo.pause();
    });
  });
});

const lightbox = document.querySelector("#lightbox");

if (lightbox) {
  const lightboxImage = lightbox.querySelector("img");
  const closeButton = lightbox.querySelector("button");

  document.querySelectorAll("[data-full]").forEach((memory) => {
    memory.addEventListener("click", () => {
      lightboxImage.src = memory.dataset.full;
      lightboxImage.alt = memory.querySelector("img").alt;
      lightbox.showModal();
    });
  });

  const closeLightbox = () => {
    lightbox.close();
    window.setTimeout(() => {
      lightboxImage.src = "";
    }, 150);
  };

  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
}

const loveButton = document.querySelector("#loveButton");
const heartRain = document.querySelector("#heartRain");

function createHeart(index) {
  const heart = document.createElement("span");
  heart.className = "falling-heart";
  heart.textContent = index % 4 === 0 ? "♥" : "♡";
  heart.style.left = `${3 + Math.random() * 94}%`;
  heart.style.fontSize = `${17 + Math.random() * 30}px`;
  heart.style.setProperty("--duration", `${2.8 + Math.random() * 2}s`);
  heart.style.setProperty("--rotate", `${-70 + Math.random() * 140}deg`);
  heart.style.animationDelay = `${Math.random() * .45}s`;
  heartRain.appendChild(heart);
  window.setTimeout(() => heart.remove(), 5500);
}

if (loveButton) {
  loveButton.addEventListener("click", () => {
    for (let index = 0; index < 38; index += 1) createHeart(index);
  });
}
