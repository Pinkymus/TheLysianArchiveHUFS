function renderCreatePost() {
    const container = document.getElementById("create-post");
    container.innerHTML = "";

    // Only authenticated users can create posts
    if (!Auth.isAuthenticated()) {
        container.innerHTML = `
            <h2>Join the discussion!</h2>
            <p class="centered">
                <a href="login.html">Login</a>
                or create an account to write a post.
            </p>
        `;
        return;
    }

    const title = document.createElement("h2");
    title.textContent = "Write a post";

    const form = document.createElement("form");
    form.id = "create-post-form";

    form.innerHTML = `
        <div class="fancy-lable">
            <input type="text"
                id="post-title"
                name="title"
                placeholder=" "
                maxlength="255"
                required>
            <label for="post-title">Post title</label>
        </div>

        <textarea
            id="post-content"
            name="content"
            rows="6"
            placeholder="What is on your mind?"
            required
        ></textarea>

        <div class="fancy-lable">
            <input type="url"
                id="post-image"
                name="img"
                placeholder=" ">
            <label for="post-image">Image URL (optional)</label>
        </div>

        <p id="post-error-message" role="alert"></p>

        <input class="basic" type="submit" value="Publish">
        <input class="basic" type="reset" value="Cancel">
    `;

    form.addEventListener("submit", submitPost);

    container.appendChild(title);
    container.appendChild(form);
}


async function submitPost(event) {
    event.preventDefault();

    if (!Auth.isAuthenticated()) {
        alert("You must be logged in to create a post.");
        return;
    }

    const form = event.target;
    const data = new FormData(form);

    const errorMessage = form.querySelector("#post-error-message");
    const button = form.querySelector('input[type="submit"]');

    errorMessage.textContent = "";
    button.disabled = true;

    const post = {
        title: data.get("title").trim(),
        content: data.get("content").trim(),
        img: data.get("img").trim()
    };

    try {
        const response = await fetch("../api/create_post.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(post)
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            errorMessage.textContent =
                result.message || "Unable to publish post.";

            return;
        }

        // Clear the form after successful publication
        form.reset();

        // Reload the forum posts
        try {
            const posts = await loadPosts();

            renderForumPosts(
                document.getElementById("post-feed"),
                posts
            );

            // Scroll to the newly created post
            document.getElementById(`post-${result.id}`)
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
        } catch (error) {
            console.error(error);
            errorMessage.textContent =
                "Post published, but the forum could not be refreshed.";
        }

    } catch (error) {
        console.error(error);
        errorMessage.textContent = "Unable to complete the request.";
    } finally {
        button.disabled = false;
    }
}