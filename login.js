function login(event) {

    event.preventDefault();

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value;

    const errorMessage =
        document.getElementById("errorMessage");

    const correctUsername = "Kitchu";
    const correctPassword = "12345678";

    if (
        username === correctUsername &&
        password === correctPassword
    ) {

        errorMessage.style.display = "none";

        window.location.href = "pages/home.html";

    } else {

        errorMessage.style.display = "block";
    }
}