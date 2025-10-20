async function logoutUser() {
    try {
        const response = await fetch("http://localhost:80/api/auth/logout", {
            method: "POST",
            credentials: "include",
        });

        const data = await response.json();
        if (response.ok) {
            console.log("Logout successful", data);
        } else {
            console.error("Logout failed", data.error);
        }
    } catch (error) {
        console.log(error)
        console.error("Error during logout", error.message);
    }
}
