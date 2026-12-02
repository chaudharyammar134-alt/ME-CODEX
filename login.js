const loginForm = document.querySelector("#login-form");
const passwordInput = document.querySelector("#password");
const togglePasswordButton = document.querySelector("#toggle-password");
const formMessage = document.querySelector("#form-message");

togglePasswordButton.addEventListener("click", () => {
  const shouldShowPassword = passwordInput.type === "password";
  passwordInput.type = shouldShowPassword ? "text" : "password";
  togglePasswordButton.textContent = shouldShowPassword ? "Hide" : "Show";
  togglePasswordButton.setAttribute("aria-label", `${shouldShowPassword ? "Hide" : "Show"} password`);
  togglePasswordButton.setAttribute("aria-pressed", String(shouldShowPassword));
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "The sign-in screen is ready. Connect an authentication service to log in.";
});
