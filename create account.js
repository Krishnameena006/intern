function createAccount(event) {

    event.preventDefault();

    const password =
        document.getElementById("newPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const message =
        document.getElementById("accountMessage");

    if (password !== confirmPassword) {

        message.textContent =
            "Passwords do not match.";

        return;
    }

    message.textContent =
        "Account created successfully.";

    setTimeout(function () {

        window.location.href = "../index.html";

    }, 1500);
}