async function loginUser(redirect, email, password) {
    try {
        const response = await fetch("http://localhost:80/api/auth/login", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
            credentials: 'include'
        });

        const data = await response.json();

        if (response.status === 200) {
            window.location.href = redirect;
        } else {
            alert(data.error || 'Failed to log in');
        }
    } catch (error) {
        console.log(error);
        alert('Error: ' + error.message);
    }
}