document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("gameSearchForm");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const searchInput = form.querySelector("input[type='search']");
        const searchQuery = searchInput.value.trim();

        if (searchQuery) {
            window.location.href = `/games?title=${encodeURIComponent(searchQuery)}`;
        } else {
            alert("Please enter a search term.");
        }
    });
});
