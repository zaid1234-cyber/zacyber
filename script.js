document.addEventListener("DOMContentLoaded", function () {

  // 1. Update current year
  const yearElements = document.querySelectorAll(".current-year");

  yearElements.forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {

      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

    });
  }


  const contactForm = document.querySelector("#contact-form");

  if (contactForm) {

    const nameInput = document.querySelector("#name");
    const emailInput = document.querySelector("#email");
    const subjectInput = document.querySelector("#subject");
    const messageInput = document.querySelector("#message");
    const successMessage = document.querySelector("#form-success");

    function showError(input, errorId, message) {
      const error = document.querySelector("#" + errorId);

      if (error) {
        error.textContent = message;
      }

      input.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");
    }

    function clearError(input, errorId) {
      const error = document.querySelector("#" + errorId);

      if (error) {
        error.textContent = "";
      }

      input.classList.remove("invalid");
      input.removeAttribute("aria-invalid");
    }

    function validateName() {
      if (nameInput.value.trim().length < 3) {
        showError(
          nameInput,
          "name-error",
          "Please enter at least 3 characters."
        );
        return false;
      }

      clearError(nameInput, "name-error");
      return true;
    }

    function validateEmail() {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(emailInput.value.trim())) {
        showError(
          emailInput,
          "email-error",
          "Please enter a valid email address."
        );
        return false;
      }

      clearError(emailInput, "email-error");
      return true;
    }

    function validateSubject() {
      if (subjectInput.value.trim().length < 3) {
        showError(
          subjectInput,
          "subject-error",
          "Subject must contain at least 3 characters."
        );
        return false;
      }

      clearError(subjectInput, "subject-error");
      return true;
    }

    function validateMessage() {
      if (messageInput.value.trim().length < 10) {
        showError(
          messageInput,
          "message-error",
          "Message must contain at least 10 characters."
        );
        return false;
      }

      clearError(messageInput, "message-error");
      return true;
    }

    nameInput.addEventListener("input", validateName);
    emailInput.addEventListener("input", validateEmail);
    subjectInput.addEventListener("input", validateSubject);
    messageInput.addEventListener("input", validateMessage);

    // Submit event
    contactForm.addEventListener("submit", function (event) {

      event.preventDefault();

      const nameValid = validateName();
      const emailValid = validateEmail();
      const subjectValid = validateSubject();
      const messageValid = validateMessage();

      if (
        nameValid &&
        emailValid &&
        subjectValid &&
        messageValid
      ) {

        successMessage.textContent =
          "Form submitted successfully! This is a demonstration form.";

        contactForm.reset();

      } else {

        successMessage.textContent = "";

      }

    });

  }

});
