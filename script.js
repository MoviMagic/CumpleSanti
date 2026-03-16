const music = document.getElementById("background-music");
const musicControl = document.getElementById("music-control");

// Iniciar experiencia
function startExperience() {
  const overlay = document.getElementById("welcome-overlay");
  overlay.style.display = "none";

  if (music.paused) {
    music.play().catch((error) => {
      console.error("No se pudo reproducir la música:", error);
    });
  }
}

// Cuenta regresiva
function startCountdown() {
  // Fecha del cumpleaños: 18-12-2026 a las 16:00 hrs
  const birthdayDate = new Date("2026-12-18T16:00:00");

  const countdownElements = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
  };

  function updateCountdown() {
    const now = new Date();
    const timeDifference = birthdayDate - now;

    if (timeDifference > 0) {
      const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);

      countdownElements.days.innerText = String(days).padStart(2, "0");
      countdownElements.hours.innerText = String(hours).padStart(2, "0");
      countdownElements.minutes.innerText = String(minutes).padStart(2, "0");
      countdownElements.seconds.innerText = String(seconds).padStart(2, "0");
    } else {
      countdownElements.days.innerText = "00";
      countdownElements.hours.innerText = "00";
      countdownElements.minutes.innerText = "00";
      countdownElements.seconds.innerText = "00";
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// Alternar música
function toggleMusic() {
  if (music.paused) {
    music.play().catch((error) => {
      console.error("No se pudo reproducir la música:", error);
    });
    musicControl.innerHTML = '<i class="fas fa-pause"></i>';
  } else {
    music.pause();
    musicControl.innerHTML = '<i class="fas fa-play"></i>';
  }
}

// WhatsApp RSVP
function sendWhatsAppMessage(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const guests = document.getElementById("guests").value.trim();
  const confirmation = document.getElementById("confirmation").value;
  const message = document.getElementById("message").value.trim() || "Sin mensaje";

  const whatsappNumber = "56953916562";

  const whatsappMessage =
    `Hola, soy ${name}. ` +
    `Confirmación: ${confirmation}. ` +
    `Teléfono: ${phone}. ` +
    `Cantidad de asistentes: ${guests}. ` +
    `Mensaje: ${message}`;

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  window.open(whatsappURL, "_blank");
}

document.addEventListener("DOMContentLoaded", () => {
  startCountdown();
});