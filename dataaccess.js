const applicationData = {
    characters: null,
    posts: null,
    fanart: null,
    featuredFanart: null,
};

const DATA_BASE_URL = new URL(".", document.currentScript.src).pathname;

async function loadData() {
    const [characters, posts, fanart, featured_fanart] = await Promise.all([
        getData("data/characters.json"),
        getData("data/posts.json"),
        getData("data/fanart.json"),
        getData("data/featured-fanart.json")
    ]);

    applicationData.characters = characters.characters;
    applicationData.posts = posts.posts;
    applicationData.fanart = fanart;
    applicationData.featuredFanart = featured_fanart;
}

async function getData(path) {
    const response = await fetch(DATA_BASE_URL + path);
    return response.json();
}