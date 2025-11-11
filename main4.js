const slides = document.getElementById("slides");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const thumbnails = document.getElementById("thumbnails");
const slideCount = slides.children.length;
let index = 0;
let autoSlideInterval;

// Create thumbnail images
for (let i = 0; i < slideCount; i++) {
  const thumb = document.createElement("div");
  thumb.classList.add("thumbnail");
  thumb.innerHTML = `<img src="${
    slides.children[i].querySelector("img").src
  }" alt="thumb">`;
  thumb.addEventListener("click", () => goToSlide(i));
  thumbnails.appendChild(thumb);
}

const thumbnailEls = document.querySelectorAll(".thumbnail");

function updateSlidePosition() {
  slides.style.transform = `translateX(-${index * 100}%)`;
  thumbnailEls.forEach((thumb, i) => {
    thumb.classList.toggle("active", i === index);
  });
}

function nextSlide() {
  index = (index + 1) % slideCount;
  updateSlidePosition();
}

function prevSlide() {
  index = (index - 1 + slideCount) % slideCount;
  updateSlidePosition();
}

function goToSlide(i) {
  index = i;
  updateSlidePosition();
  resetAutoSlide();
}

nextBtn.addEventListener("click", () => {
  nextSlide();
  resetAutoSlide();
});
prevBtn.addEventListener("click", () => {
  prevSlide();
  resetAutoSlide();
});

// Auto slide
function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 3000);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}

// Initialize
updateSlidePosition();
startAutoSlide();
