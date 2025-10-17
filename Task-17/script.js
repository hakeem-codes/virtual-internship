const age = document.getElementById("age");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

function Check() {
  const ageValue = age.value.trim();

  if (ageValue === "") {
    result.textContent = "Please enter your age";
  } else if (Number(ageValue) >= 18) {
    result.textContent = "You are eligible to vote";
  } else {
    result.textContent = "You are not eligible to vote";
  }
}

btn.addEventListener("click", Check);
