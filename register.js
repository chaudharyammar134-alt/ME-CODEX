const form = document.querySelector("#register-form");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirm-password");
const message = document.querySelector("#form-message");

function checkPasswordsMatch() {
  if (password.value !== confirmPassword.value) {
    confirmPassword.setCustomValidity("Passwords must match.");
  } else {
    confirmPassword.setCustomValidity("");
  }
}

password.addEventListener("input", checkPasswordsMatch);
confirmPassword.addEventListener("input", checkPasswordsMatch);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  checkPasswordsMatch();

  if (!form.reportValidity()) return;

  message.textContent =
    "The registration form is ready. Connect a backend to create accounts.";
});