async function fetchGames(userId, gameId) {
    const url = `http://localhost:80/api/favorites/${userId}/${gameId}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            return null;
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching categories:", error);
        return null;
    }
}

module.exports = fetchGames;