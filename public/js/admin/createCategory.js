document.getElementById("createCategoryForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("nameInput").value;

    try {
        const response = await fetch("http://localhost:80/api/categories", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                name: name
            }),
        });

        if (!response.ok) {
            const error = await response.json();
            alert(`Error creating game: ${error.message || response.statusText}`);
            return;
        }

        const result = await response.json();
        if (!result.id) {
            alert("Category created but no ID returned.");
            return;
        }

        alert("Category created!")
        window.location.href = '/';

    } catch (error) {
        console.error("Network error:", error);
        alert("Failed to submit the form. Please try again.");
    }
});
