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