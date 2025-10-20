async function fetchUsers() {
    const url = 'http://localhost:80/api/users';

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Failed to fetch data');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching profiles:', error);
        return null;
    }
}

module.exports = fetchUsers;
