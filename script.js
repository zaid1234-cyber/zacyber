 document.addEventListener("DOMContentLoaded", function () {

  // 1. Update the current year
  const yearElements = document.querySelectorAll(".current-year");

  yearElements.forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });


  // 2. Mobile Navigation Menu
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "إغلاق قائمة التنقل" : "فتح قائمة التنقل"
      );

    });

    const navLinks = mainNav.querySelectorAll("a");

    navLinks.forEach(function (link) {

      link.addEventListener("click", function () {

        mainNav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "فتح قائمة التنقل");

      });

    });

  }

  const quizOptions = document.querySelectorAll(".quiz-option");
  const quizFeedback = document.querySelector("#quiz-feedback");

  quizOptions.forEach(function (option) {

    option.addEventListener("click", function () {

      // Remove previous answer styles
      quizOptions.forEach(function (button) {
        button.classList.remove("correct", "wrong");
      });

      const isCorrect = option.dataset.correct === "true";

      if (isCorrect) {

        option.classList.add("correct");

        if (quizFeedback) {
          quizFeedback.textContent = "إجابة صحيحة! أحسنت.";
          quizFeedback.style.color = "#238653";
        }

      } else {

        option.classList.add("wrong");

        if (quizFeedback) {
          quizFeedback.textContent = "إجابة غير صحيحة، حاول مرة أخرى.";
          quizFeedback.style.color = "#c0392b";
        }

      }

    });

  });


  const contactForm = document.querySelector("#contact-form");

  if (contactForm) {

    const nameInput = document.querySelector("#name");
    const emailInput = document.querySelector("#email");
    const subjectInput = document.querySelector("#subject");
    const messageInput = document.querySelector("#message");
    const successMessage = document.querySelector("#form-success");

    function showFieldError(input, errorId, message) {

      const errorElement = document.querySelector("#" + errorId);

      if (errorElement) {
        errorElement.textContent = message;
      }

      input.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");

    }

    function clearFieldError(input, errorId) {

      const errorElement = document.querySelector("#" + errorId);

      if (errorElement) {
        errorElement.textContent = "";
      }

      input.classList.remove("invalid");
      input.removeAttribute("aria-invalid");

    }
    function validateName() {

      if (nameInput.value.trim().length < 3) {

        showFieldError(
          nameInput,
          "name-error",
          "يرجى كتابة اسم مكوّن من 3 أحرف على الأقل."
        );

        return false;
      }

      clearFieldError(nameInput, "name-error");
      return true;

    }

    function validateEmail() {

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(emailInput.value.trim())) {

        showFieldError(
          emailInput,
          "email-error",
          "يرجى إدخال بريد إلكتروني صحيح."
        );

        return false;
      }

      clearFieldError(emailInput, "email-error");
      return true;

    }


    // Validate the subject
    function validateSubject() {

      if (subjectInput.value.trim().length < 3) {
           showFieldError(
          subjectInput,
          "subject-error",
          "يرجى كتابة موضوع من 3 أحرف على الأقل."
        );

        return false;
      }

      clearFieldError(subjectInput, "subject-error");
      return true;

    }


    // Validate the message
    function validateMessage() {

      if (messageInput.value.trim().length < 10) {

        showFieldError(
          messageInput,
          "message-error",
          "يجب أن تحتوي الرسالة على 10 أحرف على الأقل."
        );

        return false;
      }

      clearFieldError(messageInput, "message-error");
      return true;

    }


    // Clear errors while typing
    nameInput.addEventListener("input", validateName);
    emailInput.addEventListener("input", validateEmail);
    subjectInput.addEventListener("input", validateSubject);
    messageInput.addEventListener("input", validateMessage);


    // Form submission
    contactForm.addEventListener("submit", function (event) {

      event.preventDefault();

      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isSubjectValid = validateSubject();
      const isMessageValid = validateMessage();

      if (
        isNameValid &&
        isEmailValid &&
        isSubjectValid &&
        isMessageValid
      ) {

        if (successMessage) {
          successMessage.textContent =
            "تم التحقق من البيانات بنجاح! هذا نموذج تجريبي ولا يرسل البيانات إلى خادم.";
        }

        contactForm.reset();

        // Clear any remaining validation styles
        const inputs = contactForm.querySelectorAll("input, textarea");

        inputs.forEach(function (input) {
          input.classList.remove("invalid");
          input.removeAttribute("aria-invalid");
        });

      } else {

        if (successMessage) {
          successMessage.textContent = "";
        }

      }

    });

  }

});