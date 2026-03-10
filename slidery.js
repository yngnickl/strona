const sliders = document.querySelectorAll(".slider1, .slider2");

sliders.forEach(slider => {

  const slides = slider.querySelectorAll(".slide");
  const next = slider.querySelector(".next");
  const prev = slider.querySelector(".prev");

  let index = 0;
  let interval;

  function showSlide(i) {
    slides[index].classList.remove("active");
    index = (i + slides.length) % slides.length;
    slides[index].classList.add("active");
  }

  function startAutoSlide() {
    interval = setInterval(() => {
      showSlide(index + 1);
    }, 5000);
  }

  function resetAutoSlide() {
    clearInterval(interval);
    startAutoSlide();
  }

  next.addEventListener("click", () => {
    showSlide(index + 1);
    resetAutoSlide();
  });

  prev.addEventListener("click", () => {
    showSlide(index - 1);
    resetAutoSlide();
  });

  startAutoSlide();

});