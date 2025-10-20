async function fetchCategory(id) {
    const url = `http://localhost:80/api/categories/${id}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Failed to fetch category");
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching category:", error);
        return null;
    }
}

module.exports = fetchCategory;