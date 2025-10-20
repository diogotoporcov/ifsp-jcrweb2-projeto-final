async function fetchUser(id) {
    const url = `http://localhost:80/api/users/${id}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Failed to fetch data');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching user:', error);
        return null;
    }
}

module.exports = fetchUser;
