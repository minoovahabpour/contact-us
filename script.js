"use stript";

const form = document.querySelector(".form-container");
const footer = document.querySelector(".footer-note");
const info = document.querySelector(".info-box");

const submitBtn = document.querySelector(".submit-button");
const success = document.querySelector(".succsess-message");
const error = document.querySelector(".error-message");
const inputs = document.querySelectorAll(".form-input, .text-input");
const formInputs = document.querySelector('.contact-form')

window.addEventListener("load", () => {
  form.classList.add("animate-form");
  footer.classList.add("animate-footer");
  info.classList.add("animate-info");
});

const formsubmit = function (e) {
    e.preventDefault()

  let allField = true;

  inputs.forEach((input) => {
    if (input.value.trim() === "") {
      allField = false;
    }
  });

  if (allField) {
    success.classList.remove("hidden");
    error.classList.add("hidden");
    formInputs.reset();
  } else {
    error.classList.remove("hidden");
    success.classList.add("hidden");
  }
};

submitBtn.addEventListener("click", formsubmit);

formInputs.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    formsubmit(e);
  }
});
