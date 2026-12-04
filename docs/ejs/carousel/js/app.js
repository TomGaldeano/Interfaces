// SISTEMA DE PESTAÑAS
const tabs = document.querySelectorAll(".tab");
const pages = document.querySelectorAll(".page");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    pages.forEach(p => p.classList.remove("active"));

    tab.classList.add("active");

    const page = document.getElementById(tab.dataset.tab);
    page.classList.add("active");
  });
});

// CARRUSEL
const track = document.querySelector(".track");
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.querySelector(".dots");

let index = 0;
let autoplay;

slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.textContent = "●";
  dot.setAttribute("aria-label", `Ir a la diapositiva ${i + 1}`);

  dot.addEventListener("click", () => {
    goToSlide(i);
  });

  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll("button");

function updateCarousel() {
  track.style.transform = `translateX(-${index * 100}%)`;

  dots.forEach((dot, i) => {
    dot.style.color = i === index ? "#2563eb" : "#aaa";
  });
}

function goToSlide(i) {
  index = (i + slides.length) % slides.length;
  updateCarousel();
}

document.querySelector("#next").addEventListener("click", () => {
  goToSlide(index + 1);
  restartAutoplay();
});

document.querySelector("#prev").addEventListener("click", () => {
  goToSlide(index - 1);
  restartAutoplay();
});

// AUTOPLAY
function restartAutoplay() {
  clearInterval(autoplay);

  autoplay = setInterval(() => {
    goToSlide(index + 1);
  }, 4000);
}

updateCarousel();
restartAutoplay();