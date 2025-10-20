const acceptRequest = async (id) => {
    try {
        const response = await fetch(`http://localhost:80/api/requests/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                status: 'ACCEPTED',
            }),
        });

        if (!response.ok) {
            alert(`Error: ${response.statusText}`);
            return;
        }

        alert("REQUEST ACCEPTED!");
    } catch (error) {
        console.error('Request failed:', error);
    }
}