const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");

submitBtn.addEventListener("click", validateForm);

function validateForm() {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();

  if (name === "" || email === "") {
    message.style.color = "red";
    message.innerHTML = " Please fill out all fields.";
  } else if (!email.includes("@")) {
    message.style.color = "orange";
    message.innerHTML = "Please enter a valid email address.";
  } else {
    message.style.color = "green";
    message.innerHTML = "Form submitted successfully!";
  }
}
