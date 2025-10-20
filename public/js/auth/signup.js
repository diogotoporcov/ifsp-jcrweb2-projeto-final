async function signupUser(redirect, name, email, password) {
    try {
        const response = await fetch("http://localhost:80/api/auth/signup", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password }),
            credentials: 'include',
        });

        const data = await response.json();

        if (response.status === 201) {
            setTimeout(() => {
                window.location.href = redirect;
            }, 500);
        } else {
            alert(data.error || 'Failed to sign up');
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
}
