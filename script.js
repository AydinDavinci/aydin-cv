const btn = document.getElementById("toggleThemeBtn");
const icon = btn.querySelector("i");

function toggleTheme() {
   var element = document.body;
   element.classList.toggle("dark-mode");
}


btn.addEventListener("click", () => {
  icon.classList.toggle("fa-moon");
  icon.classList.toggle("fa-sun");
  console.log("icon swapped");
});