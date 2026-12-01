const btn = document.getElementById("menu-btn");
const options = document.getElementById("options");

btn.addEventListener("click", () => {
  options.classList.toggle("hidden");
});