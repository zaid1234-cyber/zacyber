 document.addEventListener("DOMContentLoaded", function () {

  // Update the current year
  const yearElements = document.querySelectorAll(".current-year");

  yearElements.forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });

  // Mobile navigation menu
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", isOpen);
    });
  }

  // Contact form
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");
    const successMessage = document.getElementById("form-success");

    function showError(input, errorId, message) {
      document.getElementById(errorId).textContent = message;
      input.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");
    }

    function clearError(input, errorId) {
      document.getElementById(errorId).textContent = "";
      input.classList.remove("invalid");
      input.removeAttribute("aria-invalid");
    }

    function validateName() {
      if (nameInput.value.trim().length < 3) {
        showError(nameInput, "name-error",
          "Name must contain at least 3 characters.");
        return false;
      }

      clearError(nameInput, "name-error");
      return true;
    }

    function validateEmail() {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(emailInput.value.trim())) {
        showError(emailInput, "email-error",
          "Please enter a valid email address.");
        return false;
      }

      clearError(emailInput, "email-error");
      return true;
    }

    function validateSubject() {
      if (subjectInput.value.trim().length < 3) {
        showError(subjectInput, "subject-error",
          "Subject must contain at least 3 characters.");
        return false;
      }

      clearError(subjectInput, "subject-error");
      return true;
    }

    function validateMessage() {
      if (messageInput.value.trim().length < 10) {
        showError(messageInput, "message-error",
          "Message must contain at least 10 characters.");
        return false;
      }

      clearError(messageInput, "message-error");
      return true;
    }

    // Validate fields while typing
    nameInput.addEventListener("input", validateName);
    emailInput.addEventListener("input", validateEmail);
    subjectInput.addEventListener("input", validateSubject);
    messageInput.addEventListener("input", validateMessage);

    // Form submit event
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

  // About page quiz
  const quizOptions = document.querySelectorAll(".quiz-option");
  const quizFeedback = document.getElementById("quiz-feedback");

  quizOptions.forEach(function (option) {

    option.addEventListener("click", function () {

      quizOptions.forEach(function (item) {
        item.classList.remove("correct", "wrong");
      });
      if (option.dataset.correct === "true") {
        option.classList.add("correct");
        quizFeedback.textContent = "Correct answer! Well done.";
      } else {
        option.classList.add("wrong");
        quizFeedback.textContent =
          "Incorrect answer. Please try again.";
      }

    });

  });

});
