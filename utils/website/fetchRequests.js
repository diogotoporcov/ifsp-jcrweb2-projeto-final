async function fetchRequests() {
    const url = "http://localhost:80/api/requests";

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching requests:", error);
        return [];
    }
}

module.exports = fetchRequests;