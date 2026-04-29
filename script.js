document.getElementById("userForm").addEventListener("submit", function(e) {
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Strong password rule:
    // 1 uppercase, 1 lowercase, 1 number, 1 special character, min 8 chars
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

    if (!passwordRegex.test(password)) {
        alert("Password must contain:\n- Uppercase letter\n- Lowercase letter\n- Number\n- Special character\n- Minimum 8 characters");
        e.preventDefault();
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        e.preventDefault();
        return;
    }

    alert("Form submitted successfully!");
});