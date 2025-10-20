async function fetchGames(title, category, sort, order) {
    const params = new URLSearchParams();

    if (title) params.append('title', title);
    if (category) params.append('category', category);
    if (sort) params.append('sort', sort);
    if (order) params.append('order', order);

    const url = `http://localhost:80/api/games?${params.toString()}`;
    console.log(url)

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Failed to fetch data');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching games:', error);
        return [];
    }
}

module.exports = fetchGames;