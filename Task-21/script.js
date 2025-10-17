const heading = document.getElementById("heading");
const message = document.querySelector("#message");
const changeTextBtn = document.getElementById("changeTextBtn");
const toggleBtn = document.querySelector("#toggleBtn");

changeTextBtn.addEventListener("click", () => {
  heading.innerHTML = "Text Changed Successfully!";
  message.innerHTML = "You just learned DOM manipulation 🎉";
  message.style.color = "green";
});

toggleBtn.addEventListener("click", () => {
  message.classList.toggle("hidden");
});
