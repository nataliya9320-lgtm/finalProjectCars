function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

function toggleCars() {
  const gallery = document.querySelector(".grid-gallery");

  if (gallery.style.display === "none") {
    gallery.style.display = "grid";
  } else {
    gallery.style.display = "none";
  }
}