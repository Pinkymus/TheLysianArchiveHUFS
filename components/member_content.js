async function renderMemberContent() {
    const isAuthenticated = Auth.isAuthenticated();
    const container = document.getElementById("member-content");

    console.log(isAuthenticated);
    if (!isAuthenticated) {
        container.innerHTML = `
            <h2>Member Content</h2>

            <p>
                &#x1F512;
                Login required to view member-only content.
                &#x1F512;
            </p>

            <a href="login.html" class="basic">
                Login or create an account
            </a>
        `;

        return;
    }

    container.innerHTML = `
        <h2>Member Content</h2>
        <p>Loading member content...</p>
    `;

    try {
        const response = await fetch("../api/member_content.php", {
            method: "GET",
            credentials: "same-origin",
            cache: "no-store"
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            container.innerHTML = `<h2>Member Content</h2>`;

            const message = document.createElement("p");
            message.textContent = result.message;
            container.appendChild(message);

            return;
        }

        container.innerHTML = result.content;

    } catch (error) {
        console.error(error);

        container.innerHTML = `
            <h2>Member Content</h2>
            <p>Unable to load member content at this time.</p>
        `;
    }
}