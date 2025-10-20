document.addEventListener("DOMContentLoaded", () => {
    document.getElementById('signupForm').addEventListener('submit', async function (event) {
        event.preventDefault();

        const name = document.getElementById('nameInput').value.trim();
        const email = document.getElementById('emailInput').value.trim();
        const password = document.getElementById('passwordInput').value;

        await signupUser("/", name, email, password);
    });
});