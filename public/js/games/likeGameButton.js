document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".like-button").forEach(button => {
        button.addEventListener("click", async function() {
            const userId = this.dataset.userId;
            const gameId = this.dataset.id;

            try {
                const checkResponse = await fetch(`http://localhost:80/api/favorites/${userId}/${gameId}`, {
                    method: 'GET',
                    credentials: 'include'
                });

                if (checkResponse.status === 500) throw new Error('Server error occurred.');

                const favoriteExists = checkResponse.status === 200;

                const method = favoriteExists ? "DELETE" : "POST";

                const response = await fetch(`http://localhost:80/api/favorites/${userId}/${gameId}`, {
                    method: method,
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include'
                });

                if (!response.ok) throw new Error('An error occurred with your request.');

                if (favoriteExists) {
                    button.classList.remove('active');
                } else {
                    button.classList.add('active');
                }
            } catch (error) {
                alert(`Error: ${error.message}`);
            }
        });
    });
});
