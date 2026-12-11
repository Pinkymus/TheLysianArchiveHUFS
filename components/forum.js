function initForumPosts() {
    // TODO: there is no functionality yet :D
}

function renderForumPosts(parent, posts) {
    parent.innerHTML = posts ? getForumPosts(posts): "";
}

function getForumPosts(posts) {
    return posts.map(getPost).join("");
}

function getPost(post) {
    const post_id = `post-${post.id}`;
    let all_comments = "";
    all_comments += post.comments.map(c => getComment(c, post.id)).join("<hr>");
    const img = getSafeImageUrl(post.img);

    return `
        <article id="${post_id}"
         class="forum-post ${post.liked ? "liked" : ""}">
            <h2>${escapeHtml(post.title)}</h2>
            <h3>${escapeHtml(post.poster)}</h3>
            <div  class="date">${new Date(post.date).toLocaleString("en-GB")}</div>

            <div style="
                text-align: center;
                background-image: ${img
                    ? `linear-gradient(
                        rgba(255,255,255,0.8),
                        rgba(255,255,255,0.8)
                    ), url('${img}')`
                    : "none"};
                background-size: cover;
                background-position: center;
                overflow: hidden;
            ">
                ${img
                    ? `<img src="${img}"
                            alt="Post image"
                            style="
                                display: block;
                                margin: auto;
                                max-width: 100%;
                                max-height: 500px;
                                object-fit: contain;
                            ">`
                    : ""}
            </div>

            ${post.content.map(c => `<p>${escapeHtml(c)}</p>`).join("")}
            <p class="likes">
                ${getCommentButton(post.comments.length, post_id)}
                ${getLikeButton(post.likes, post_id, post.id)}
            </p>
            <div class="forum-comment-section">
                ${all_comments}
                ${getCommentForm(post)}
            </div>
        </article>
    `
}

function getCommentForm(post) {
    if (!Auth.isAuthenticated()) {
        return `
            <p class="centered" style="opacity: 0.6;">
                <a href="login.html">Login</a>
                or create an account to join the discussion.
            </p>
        `;
    }

    return `
        <form onsubmit="submitComment(event, ${post.id})">
            <textarea
                id="post-${post.id}-comment-field"
                name="comment"
                rows="3"
                maxlength="5000"
                placeholder="Write a comment..."
                required
            ></textarea>

            <button type="submit">Comment</button>
        </form>
    `;
}

function getComment(comment, postid) {
    const comment_id = `comment-${postid}-${comment.id}`;
    return `
    <div id="${comment_id}"
     class="forum-comment ${comment.liked ? "liked" : ""}">
        <h4>${escapeHtml(comment.poster)}</h4>
        <div class="date">${new Date(comment.date).toLocaleString("en-GB")}</div>
        <p>${escapeHtml(comment.content)}</p>
        <p class="likes">
            ${getLikeButton(comment.likes, comment_id, comment.id)}
        </p>
    </div>
    `
}

function getLikeButton(likes, parent_id, post_id) {
    return `
        <button onclick="toggleLike(${post_id}, '${parent_id}', this)"
                title="${Auth.isAuthenticated()
                    ? "Like or unlike"
                    : "Login required to like"}">
            &hearts;
            <span id="${parent_id}-likes">${likes}</span>
        </button>
    `;
}


async function toggleLike(post_id, parent_id, button) {
    if (!Auth.isAuthenticated()) {
        alert("You must be logged in to like a post.");
        return;
    }

    button.disabled = true;

    try {
        const response = await fetch("../api/like.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                post_id
            })
        });

        const result = await response.json();

        if (!result.success) {
            alert(result.message);
            return;
        }

        document.getElementById(`${parent_id}-likes`)
            .textContent = result.likes;

        document.getElementById(parent_id)
            .classList.toggle("liked", result.liked);

    } catch (error) {
        console.error(error);
        alert("Unable to update likes.");
    } finally {
        button.disabled = false;
    }
}

function getCommentButton(comments, parent_id) {
    return `
    <button onClick="
        if(document.getElementById('${parent_id}').classList.contains('show')){
            document.getElementById('${parent_id}').classList.remove('show');
        } else {
            document.getElementById('${parent_id}').classList.add('show');
            }
        ">
        &#128488; <span id="${parent_id}-comments">${comments}<span>
    </button>
    `
}

function submitComment(event) {
    // dont reload the page
    event.preventDefault();
    // TODO
}

async function submitComment(event, post_id) {
    event.preventDefault();

    if (!Auth.isAuthenticated()) {
        alert("You must be logged in to comment.");
        return;
    }

    const form = event.target;
    const field = form.querySelector("textarea");
    const button = form.querySelector("button");
    const content = field.value.trim();

    if (!content) {
        return;
    }

    button.disabled = true;

    try {
        const response = await fetch("../api/comment.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                post_id,
                content
            })
        });

        const result = await response.json();

        if (!result.success) {
            alert(result.message);
            return;
        }

        field.value = "";

        // Remember which comment sections were open
        const openPosts = Array.from(
            document.querySelectorAll(".forum-post.show")
        ).map(post => post.id);

        // Fetch updated posts
        const posts = await loadPosts();

        renderForumPosts(
            document.getElementById("post-feed"),
            posts
        );

        // Restore the open comment sections
        openPosts.forEach(id => {
            document.getElementById(id)?.classList.add("show");
        });

    } catch (error) {
        console.error(error);
        alert("Unable to complete the comment request.");
    } finally {
        button.disabled = false;
    }
}

function escapeHtml(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}


function getSafeImageUrl(img) {
    if (!img) {
        return "";
    }

    try {
        const url = new URL(assetPath(img), document.baseURI);

        if (!["http:", "https:"].includes(url.protocol)) {
            return "";
        }

        return escapeHtml(url.href.replaceAll("'", "%27"));

    } catch {
        return "";
    }
}