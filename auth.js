const Auth = {
    user: null,
    demoMode: false,

    async init() {
        const response = await fetch("../api/getuser.php");

        if (!response.ok) {
            throw new Error("Could not retrieve user.");
        }

        const data = await response.json();

        this.user = data.user;
        this.demoMode = data.demo_mode;

        return this.user;
    },

    async login(username, password) {
        const response = await fetch("../api/login.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        const data = await response.json();

        if (data.success) {
            this.user = data.user;
            this.demoMode = data.user.is_demo;
        }

        return data;
    },

    async logout() {
        const response = await fetch(
            `${BASE_URL}api/logout.php`,
            {
                method: "POST"
            }
        );

        if (!response.ok) {
            throw new Error("Logout failed.");
        }

        this.user = null;
    },

    isAuthenticated() {
        return this.user !== null;
    }
};