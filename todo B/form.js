 const form = document.getElementById('registrationForm');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Input fields
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const confirmPassword = document.getElementById('confirmPassword').value;

      // Error elements
      const nameError = document.getElementById('nameError');
      const emailError = document.getElementById('emailError');
      const passwordError = document.getElementById('passwordError');
      const confirmPasswordError = document.getElementById('confirmPasswordError');
      const successMessage = document.getElementById('successMessage');

      // Reset errors
      nameError.style.display = 'none';
      emailError.style.display = 'none';
      passwordError.style.display = 'none';
      confirmPasswordError.style.display = 'none';
      successMessage.style.display = 'none';

      let isValid = true;

      // Name validation
      if (name === '') {
        nameError.style.display = 'block';
        isValid = false;
      }

      // Email validation
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!email.match(emailPattern)) {
        emailError.style.display = 'block';
        isValid = false;
      }

      // Password validation
      if (password.length < 6) {
        passwordError.style.display = 'block';
        isValid = false;
      }

      // Confirm password validation
      if (password !== confirmPassword || confirmPassword === '') {
        confirmPasswordError.style.display = 'block';
        isValid = false;
      }

      // Success
      if (isValid) {
        successMessage.style.display = 'block';
        form.reset();
      }
    });