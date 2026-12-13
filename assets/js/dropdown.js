const dropdown = document.querySelector(".dropdown");
const toggle = document.querySelector(".dropdown-toggle");


toggle.addEventListener("click", function(event) {
     event.stopPropagation();
     dropdown.classList.toggle("active");
});


document.addEventListener("click", function (event) {
   if (!dropdown.contains(event.target)) {
    dropdown.classList.remove("active");
   }
});