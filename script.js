const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function showNextSlide() {
  // hide current
  slides[currentSlide].classList.remove('active');

  // move to next
  currentSlide = (currentSlide + 1) % slides.length;

  // show next
  slides[currentSlide].classList.add('active');
}

// change slide every 3 seconds
setInterval(showNextSlide, 2000);
