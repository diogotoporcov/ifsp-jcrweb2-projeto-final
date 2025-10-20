document.getElementById("createGameForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const formData = {
        title: document.getElementById("titleInput").value,
        description: document.getElementById("descriptionInput").value,
        category: document.getElementById("categoryIdInput").value,
        releaseDate: document.getElementById("releaseDateInput").value,
        coverUrl: document.getElementById("coverUrlInput").value,
        downloadUrl: document.getElementById("downloadUrlInput").value,
    };

    const params = new URLSearchParams(window.location.search);
    const requestId = params.get("requestId");

    if (!formData.title || !formData.description || !formData.category ||
        !formData.releaseDate || !formData.coverUrl || !formData.downloadUrl) {
        alert("All fields are required.");
        return;
    }

    try {
        const response = await fetch("http://localhost:80/api/games", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });

        if (!response.ok) {
            const error = await response.json();
            alert(`Error creating game: ${error.message || response.statusText}`);
            return;
        }

        const result = await response.json();
        if (!result.id) {
            alert("Game created but no ID returned. Cannot redirect.");
            return;
        }

        if (requestId) await acceptRequest(requestId);
        window.location.href = `/game/${result.id}`;

    } catch (error) {
        console.error("Network error:", error);
        alert("Failed to submit the form. Please try again.");
    }
});
