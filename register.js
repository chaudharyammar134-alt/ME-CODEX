const form = document.querySelector("#register-form");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirm-password");
const message = document.querySelector("#form-message");
const passwordHint = document.querySelector("#password-hint");

function checkPasswordsMatch() {
  if (password.value !== confirmPassword.value) {
    confirmPassword.setCustomValidity("Passwords must match.");
  } else {
    confirmPassword.setCustomValidity("");
  }
}
function updatePasswordHint() {
  const value = password.value;
  passwordHint.className = "password-hint";

  if (value.length < 8) {
    passwordHint.textContent = "Weak — use at least 8 characters.";
    passwordHint.classList.add("hint-weak");
  } else if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) {
    passwordHint.textContent = "Fair — include a letter and a number.";
    passwordHint.classList.add("hint-fair");
  } else {
    passwordHint.textContent = "Good — your password meets the basic requirements.";
    passwordHint.classList.add("hint-good");
  }
}
password.addEventListener("input", () => {
  updatePasswordHint();
  checkPasswordsMatch();
});
confirmPassword.addEventListener("input", checkPasswordsMatch);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  checkPasswordsMatch();

  if (!form.reportValidity()) return;

  message.textContent =
    "The registration form is ready. Connect a backend to create accounts.";
});

const eyeStateMachine = "State Machine";

document.querySelectorAll(".password-toggle").forEach((button) => {
  const passwordInput = document.getElementById(
    button.dataset.passwordTarget
  );
  const canvas = button.querySelector(".password-eye");
  let isOpenInput = null;

  if (window.rive && canvas) {
    const eyeAnimation = new window.rive.Rive({
      src: "assets/password-eye.riv",
      canvas,
      stateMachine: eyeStateMachine,
      autoplay: true,
      tabIndex: -1,
      onLoad: () => {
        eyeAnimation.resizeDrawingSurfaceToCanvas();

        const inputs =
          eyeAnimation.stateMachineInputs(eyeStateMachine) || [];

        isOpenInput = inputs.find((input) => input.name === "isOpen");

        if (isOpenInput) {
          isOpenInput.value = passwordInput.type === "text";
        }
      },
    });
  }

  button.addEventListener("click", () => {
    const isShowing = passwordInput.type === "password";

    passwordInput.type = isShowing ? "text" : "password";
    button.setAttribute(
      "aria-label",
      isShowing ? "Hide password" : "Show password"
    );
    button.setAttribute("aria-pressed", String(isShowing));

    if (isOpenInput) {
      isOpenInput.value = isShowing;
    }
  });
});