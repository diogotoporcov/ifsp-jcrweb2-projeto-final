async function fetchGamesByCategory(categoryId) {
    const url = `http://localhost:80/api/categories/${categoryId}/games`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Failed to fetch data');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching game IDs:', error);
        return [];
    }
}

module.exports = fetchGamesByCategory;
