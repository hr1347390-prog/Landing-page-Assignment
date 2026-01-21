var hamburger = document.getElementById("hamburger");
var navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});


var slides = document.getElementById("track");
var slideItems = document.querySelectorAll(".review-card");
var nextBtn = document.getElementById("forward");
var prevBtn = document.getElementById("back");
var dots = document.querySelectorAll(".nav-dot");

var index = 0;
var slideWidth = slideItems[0].offsetWidth + 40;

function updateSlider() {
  slides.style.transform = `translateX(-${index * slideWidth}px)`;

  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

nextBtn.addEventListener("click", () => {
  index++;
  if (index >= dots.length) index = 0;
  updateSlider();
});

prevBtn.addEventListener("click", () => {
  index--;
  if (index < 0) index = dots.length - 1;
  updateSlider();
});

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    index = i;
    updateSlider();
  });
});
var footerHamburger = document.getElementById("footerHamburger");
var footerNav = document.getElementById("footerNav");

if (footerHamburger && footerNav) {
  footerHamburger.addEventListener("click", () => {
    footerNav.classList.toggle("active");
  });
}
