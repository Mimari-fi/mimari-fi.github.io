// Kuvagalleria ja lightbox: kuva aukeaa suurena sivun päälle.

const items = document.querySelectorAll(".gallery-item");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("figcaption");

let currentIndex = 0;

// Näyttää lightboxissa kuvan numerolla index
function showImage(index) {
  currentIndex = (index + items.length) % items.length;
  const thumb = items[currentIndex].querySelector("img");
  lightboxImage.src = thumb.dataset.large;   // isompi versio kuvasta
  lightboxImage.alt = thumb.alt;
  // Kuvateksti otetaan alt-tekstistä
  lightboxCaption.textContent = thumb.alt + " (" + (currentIndex + 1) + " / " + items.length + ")";
}

// Pikkukuvan klikkaus avaa lightboxin
items.forEach(function (item, index) {
  item.addEventListener("click", function () {
    showImage(index);
    lightbox.showModal();   // dialog sivun päälle; Esc sulkee automaattisesti
  });
});

lightbox.querySelector(".lb-prev").addEventListener("click", function () {
  showImage(currentIndex - 1);
});

lightbox.querySelector(".lb-next").addEventListener("click", function () {
  showImage(currentIndex + 1);
});

lightbox.querySelector(".lb-close").addEventListener("click", function () {
  lightbox.close();
});

// Nuolinäppäimet vaihtavat kuvaa
lightbox.addEventListener("keydown", function (event) {
  if (event.key === "ArrowLeft") {
    showImage(currentIndex - 1);
  } else if (event.key === "ArrowRight") {
    showImage(currentIndex + 1);
  }
});

// Klikkaus tummalle taustalle sulkee lightboxin
lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

// Suljettaessa kohdistus palaa kuvaan, josta lightbox avattiin
lightbox.addEventListener("close", function () {
  items[currentIndex].focus();
});
