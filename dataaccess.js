const applicationData = {
    characters: null,
    posts: null,
    fanart: null,
    featuredFanart: null,
};

const DATA_BASE_URL = new URL(".", document.currentScript.src).pathname;

async function loadData() {
    const [characters, fanart, featured_fanart] = await Promise.all([
        getData("data/characters.json"),
        getData("data/fanart.json"),
        getData("data/featured-fanart.json")
    ]);

    applicationData.characters = characters.characters;
    applicationData.fanart = fanart;
    applicationData.featuredFanart = featured_fanart;
}

async function getData(path) {
    const response = await fetch(DATA_BASE_URL + path);
    return response.json();
}

async function loadPosts() {
    const response = await fetch(
        DATA_BASE_URL + "api/posts.php",
        {
            cache: "no-store",
            credentials: "same-origin"
        }
    );

    if (!response.ok) {
        throw new Error("Unable to retrieve forum posts.");
    }

    const data = await response.json();

    applicationData.posts = data.posts;

    return applicationData.posts;
}