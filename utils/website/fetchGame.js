async function fetchGame(id) {
    const url = `http://localhost:80/api/games/${id}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Failed to fetch data');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching games:', error);
        return null;
    }
}

module.exports = fetchGame;