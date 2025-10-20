async function fetchCategories() {
    const url = "http://localhost:80/api/categories";

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching categories:", error);
        return [];
    }
}

module.exports = fetchCategories;