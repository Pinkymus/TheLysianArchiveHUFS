// const BASE_URL = window.location.origin == "http://localhost:5500" ? "/" : "/assignments/V2/V2_4/";
const BASE_URL = new URL(".", document.currentScript.src).pathname;

const pages = {
    "/index.html": {
        title: "The Lysian Archive",
        active: "home-link"
    },
    "/pages/world.html": {
        title: "The World of Lysies",
        active: "world-link"
    },
    "/pages/magic.html": {
        title: "Aura",
        active: "magic-link"
    },
    "/pages/characters.html": {
        title: "Characters from the Lysian Universe",
        active: "characters-link"
    },
    "/pages/forums.html": {
        title: "Forum",
        active: "forums-link"
    },
    "/pages/community.html": {
        title: "Community",
        active: "community-link"
    },
    "/pages/login.html": {
        title: "Login",
        active: "login-link"
    },
    "/pages/account.html": {
        title: "Your Account",
        active: "account-link"
    }
};

window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    const world = document.querySelector(".world-page-background");
    const characters = document.querySelector(".character-page-background");

    if (world) {
        world.style.backgroundPositionY = `${300 - scrollY * 0.1}px`;
    }

    if (characters) {
        characters.style.transform = `translateY(${-scrollY * 0.2}px)`;
    }
});


const button_styles = document.createElement("link");
button_styles.href = BASE_URL + `common-styles/buttons.css`;
button_styles.rel = "stylesheet";
document.head.appendChild(button_styles);


function initCalendarAnimation() {
    const section = document.getElementById("explose-calendar");

    const animations = section.getAnimations({ subtree: true });

    let speed = 0;
    let target_speed = 0;
    let animation_frame = null;

    // Initially stationary
    animations.forEach(animation => {
        animation.updatePlaybackRate(0);
    });

    section.addEventListener("mouseenter", () => {
        target_speed = 1;
        startAnimation();
    });

    section.addEventListener("mouseleave", () => {
        target_speed = 0;
        startAnimation();
    });

    function startAnimation() {
        if (animation_frame === null) {
            animation_frame = requestAnimationFrame(updateSpeed);
        }
    }

    function updateSpeed() {
        speed += (target_speed - speed) * 0.07;

        //if the difference is super small just set to target
        if (Math.abs(target_speed - speed) < 0.001) {
            speed = target_speed;
        }

        animations.forEach(animation => {
            animation.updatePlaybackRate(speed);
        });

        if (speed !== target_speed) {
            animation_frame = requestAnimationFrame(updateSpeed);
        } else {
            animation_frame = null;
        }
    }
}

// CHARACTER STUFF
async function initializeCharacterCards() {
    await loadData();
    showCharacterCards();

    /* If accesed from other page 
    through an 'a' that refers to specific character*/
    if (window.location.hash) {
        const id = decodeURIComponent(window.location.hash.slice(1));
        const target = document.getElementById(id);

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
            });
        }
    }
}

async function showCharacterCards() {
    const groups = new Map();

    //Get the title of each group, from all unique groups in the data
    applicationData.characters.forEach(character => {
        if (!groups.has(character.group)) {
            groups.set(character.group, []);
        }

        groups.get(character.group).push(character);
    });

    let all_cards = "";

    groups.forEach((characters, group) => {
        all_cards += `
        <section id="${group}-characters" class="main-section">
            <h2>${group}</h2>
            ${characters.map(createCharacterCard).join("")}
        </section>
    `;
    });

    document.getElementById("characters-display").innerHTML = all_cards;
}

// Helper function to create the HTML for each character card
function createCharacterCard(character) {
    return `
        <article id="${character.name}-card" class="character-card">
            ${character.image ? `<img src="${assetPath(character.image)}" alt="${character.name}">` : ""}
            <div>
                <h3>${character.name}</h3>
                ${character.bio.map(element => `<p>${element}</p>`).join("")}
            </div>
        </article>
    `;
}

function assetPath(path) {
    if (/^(https?:)?\/\//i.test(path) || /^(data:|blob:)/i.test(path)) {
        return path;
    }

    return new URL(
        path.replace(/^\/+/, ""),
        window.location.origin + BASE_URL
    ).href;
}

// MAGNIFYER FROM HERE

function initializeMagnifying() {
    // find the relevant elemetns on the page:
    // magnifier is the div contaning the image the effect should act on
    const magnifier = document.querySelector(".magnifier");
    // image selects the image element
    const image = magnifier.querySelector("img");
    // glass is the div that functions as the effect
    const glass = magnifier.querySelector(".magnifier-glass");

    const zoom = 1.5;

    // When the user mouse over the outer container of the image, 
    // the effect should apply
    magnifier.addEventListener("mousemove", (event) => {
        const rect = image.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const glassWidth = glass.offsetWidth;
        const glassHeight = glass.offsetHeight;

        glass.style.display = "block";

        glass.style.left = `${x - glassWidth / 2}px`;
        glass.style.top = `${y - glassHeight / 2}px`;

        glass.style.backgroundImage = `url('${image.src}')`;
        glass.style.backgroundSize =
            `${image.width * zoom}px ${image.height * zoom}px`;

        glass.style.backgroundPosition =
            `${glassWidth / 2 - x * zoom}px ${glassHeight / 2 - y * zoom}px`;
    });

    magnifier.addEventListener("mouseleave", () => {
        glass.style.display = "none";
    });
}



/* Component getters */
const component = {
    header: "header",
    navigationBar: "navigation_bar",
    footer: "footer",
    auraLevels: "aura_levels",
    singleCarousel: "single_carousel",
    featuredFanart: "featured_fanart",
    decoratedTitle: "decorated_title",
    login: "login",
    featuredApply: "featured_apply",
    fanartGallery: "fanart_gallery",
    characterQuiz: "character_quiz",
    bubbleBackground: "bubble_background",
    translationBox: "translation_box",
    mathBox: "math_box",
    calendar: "calendar",
    accountInfo: "account_info",
    memberContent: "member_content",
    createPost: "create_post",
    //TODO:
    characters: "characters",
    forum: "forum",
    magnifier: "magnifier"
}

const styledComponents = new Set([
    "aura_levels",
    "fanart_gallery",
    "footer",
    "header",
    "login",
    "navigation_bar",
    "single_carousel",
    "bubble_background",
    "create_post",
]);

async function loadAccountInfo() {
    await loadComponent(component.accountInfo);
    renderAccount();
}

async function loadCreatePost() {
    await loadComponent(component.createPost);
    renderCreatePost();
}

async function loadMemberContent() {
    await loadComponent(component.memberContent);
    renderMemberContent();
}

async function loadCharacterQuiz(){
    await loadComponent(component.characterQuiz);
    await loadComponent("quiz-data");
    renderCharacterQuiz();
}

async function loadHeader() {
    await loadComponent(component.header);
    renderHeader();
}

async function loadTranslationBox() {
    await loadComponent(component.translationBox);
    renderTranslationBox()
}

async function loadMathBox() {
    await loadComponent(component.mathBox);
    renderMathBox()
}

async function loadCalendar() {
    await loadComponent(component.calendar);
    await loadComponent("calendar-date");
    renderCalendar();
}

async function loadBubbleCharacters() {
    await loadComponent(component.bubbleBackground)
    const images = [
        'https://image-cdn-prod.unvale.io/insecure/s:1600::/quality:99/aHR0cHM6Ly9kb2N1bWVudC1jZG4tbmV4dC51bnZhbGUuaW8vY2hhcmFjdGVycy9jMzQ0OWY4Yy1iZWM4LTQzMjQtYmJlMy03NWM4OWRjZTZiMTYvNTkxN2EyOTQtYzhjOC00NTkzLWEyZGMtMTFmNzczMmI5NjkyLndlYnA.webp',
        'https://image-cdn-prod.unvale.io/insecure/s:1600::/quality:99/aHR0cHM6Ly9kb2N1bWVudC1jZG4tbmV4dC51bnZhbGUuaW8vY2hhcmFjdGVycy9kZjQ2MTc3Ni0zYzA1LTRiZjctOTQ1MS1kMTg2YmVjNjY1MjYvZmJmMmFhZWItNmI5My00ZjQ4LWE3MjQtOThiMTdmNWYwNDRkLndlYnA.webp',
        'https://image-cdn-prod.unvale.io/insecure/s:1600::/quality:99/aHR0cHM6Ly9kb2N1bWVudC1jZG4tbmV4dC51bnZhbGUuaW8vY2hhcmFjdGVycy84YWYyNDM2ZC1jYTIzLTQzYTUtODkwYy0wNjI5MTVmNTM1MjYvYzI0MmZjOWUtYTY2OC00OGMwLWJmODMtMmNlNDljNzJmYTRiLndlYnA.webp',
        'https://image-cdn-prod.unvale.io/insecure/s:1600::/quality:99/aHR0cHM6Ly9kb2N1bWVudC1jZG4tbmV4dC51bnZhbGUuaW8vY2hhcmFjdGVycy80YzJjMmZiNC0zZWZiLTQxODYtYTVjNC1lMjRhYmMyM2QzNzEvM2RlNTVjNWYtMDM3MS00ZDZlLThlM2MtOTZlYWRhMTdkZGFlLndlYnA.webp',
        'https://image-cdn-prod.unvale.io/insecure/s:1600::/quality:99/aHR0cHM6Ly9kb2N1bWVudC1jZG4tbmV4dC51bnZhbGUuaW8vY2hhcmFjdGVycy80YzJjMmZiNC0zZWZiLTQxODYtYTVjNC1lMjRhYmMyM2QzNzEvNWJmMWU3ZmQtN2ExOC00ODJkLWI0N2MtODkzOTEwODg0MWE1LndlYnA.webp',
        'https://document-cdn-next.unvale.io/characters/fa15f208-649a-4c08-b6fd-0ed3988f0388/9744072f-5416-4fda-8a46-7fefbec577a0.webp'
    ]
    renderBubbleBackground(images, "bubble1")
    renderBubbleBackground(images, "bubble2")
}

async function loadFeaturedFanart() {
    await Promise.all([
        loadComponent(component.singleCarousel),
        loadComponent(component.decoratedTitle),
        loadComponent(component.featuredFanart),
        loadData()
    ]);

    renderFeaturedFanart(
        document.getElementById("featured"),
        document.getElementById("featured-artist"),
        applicationData.featuredFanart
    );
}

async function loadLogin() {
    await loadComponent(component.login);
    renderLogin(document.getElementById("login-container"));
}

async function loadFanart() {
    await loadComponent(component.fanartGallery);
    await loadData();
    renderFanart(
        document.getElementById("fanart-gallery"),
        applicationData.fanart
    );
}

async function loadFeaturedApply() {
    await loadComponent(component.decoratedTitle);
    await loadComponent(component.featuredApply);
    renderFeaturedSubmission(
        document.getElementById("featured-submission")
    );
}

async function loadNavigationBar() {
    await loadComponent(component.navigationBar);
    renderNavigationBar();
}

async function loadFooter() {
    await loadComponent(component.footer);
    renderFooter();
}

async function loadAuraLevels() {
    await loadComponent(component.auraLevels);
    renderAuraLevelCard();
}

async function loadForumPosts() {
    const [, posts] = await Promise.all([
        loadComponent(component.forum),
        loadPosts()
    ]);

    renderForumPosts(
        document.getElementById("post-feed"),
        posts
    );
}

/* Helper Functions */
const loadedComponents = new Map();

function loadComponent(name) {
    if (loadedComponents.has(name)) {
        return loadedComponents.get(name);
    }
    /* Some components have funtionality in their respective .js file */
    const scriptPromise = new Promise((resolve, reject) => {
        const script = document.createElement("script");

        script.src = BASE_URL + `components/${name}.js`;
        script.onload = resolve;
        script.onerror = reject;

        document.head.appendChild(script);
    });

    /* Component specific styling should be fetched */
    const stylePromise = new Promise((resolve, reject) => {
        if (!styledComponents.has(name)) {
            resolve();
            return;
        }

        const style = document.createElement("link");

        style.href = BASE_URL + `components/${name}.css`;
        style.rel = "stylesheet";
        style.onload = resolve;
        style.onerror = reject;

        document.head.appendChild(style);
    });

    const promise = Promise.all([scriptPromise, stylePromise]);
    loadedComponents.set(name, promise);

    return promise;
}