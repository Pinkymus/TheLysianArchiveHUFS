function renderNavigationBar() {
    const currentPage = window.location.pathname.replace(BASE_URL, "/");
    const page = pages[currentPage] ?? pages["/index.html"];

    const html = getNavigationBar()
    document.getElementById("navbar").innerHTML = html;
    document.getElementById(page.active).classList.add("active");
    document.getElementById("navbar").querySelector("#logout-link-a")
    ?.addEventListener("click", async event => {
        event.preventDefault();
        console.log("Log me out plz")
        try {
            await Auth.logout();

            window.location.href =
                `${BASE_URL}pages/login.html`;

        } catch (error) {
            console.error(error);
            alert("Unable to log out.");
        }
    });
}


function getNavigationBar() {
    return `
    <nav>
    <div class="nav-menu">

        <div class="nav-dropdown">
            <a href="${BASE_URL}index.html">
                <div id="home-link" class="nav-menu-button">
                    Home
                </div>
            </a>
        </div>

        <!-- World dropdown -->
        <div class="nav-dropdown">
            <a href="${BASE_URL}pages/world.html">
                <div id="world-link" class="nav-menu-button">
                    World
                </div>
            </a>
            <div class="nav-dropdown-content">
                <a href="${BASE_URL}pages/world.html#regions">Regions</a>
                <a href="${BASE_URL}pages/world.html#cities">Cities</a>
                <a href="${BASE_URL}pages/world.html#politics">Politics</a>
                <a href="${BASE_URL}pages/world.html#culture">Culture</a>
            </div>
        </div>

        <!-- Magic dropdown -->
        <div class="nav-dropdown">
            <a href="${BASE_URL}pages/magic.html">
                <div id="magic-link" class="nav-menu-button">
                    Magic
                </div>
            </a>
            <div class="nav-dropdown-content">
                <a href="${BASE_URL}pages/magic.html#aura">Aura</a>
                <a href="${BASE_URL}pages/magic.html#stones">Stones</a>
                <a href="${BASE_URL}pages/magic.html#brands">Brands</a>
            </div>
        </div>

        <!-- Character Dropdown -->
        <div class="nav-dropdown" style="width: 170px;">
            <a href="${BASE_URL}pages/characters.html">
                <div id="characters-link" class="nav-menu-button">
                    Characters
                </div>
            </a>
            <div class="nav-dropdown-content" style="min-width: 170px;">
                <a href="${BASE_URL}pages/characters.html#Earth-characters">Earth</a>
                <a href="${BASE_URL}pages/characters.html#The Imperial Family-characters">The Imperial Family</a>
                <a href="${BASE_URL}pages/characters.html#Companions-characters">Katharina's Companions</a>
                <a href="${BASE_URL}pages/characters.html#Ravnsund Manor-characters">Ravnsund Manor</a>
            </div>
        </div>

        <!-- Community dropdown -->
        <div class="nav-dropdown" style="width: 120px;">
            <a href="${BASE_URL}pages/community.html">
                <div id="community-link" class="nav-menu-button">
                    Community
                </div>
            </a>
            <div class="nav-dropdown-content" style="min-width: 120px;">
                <a href="${BASE_URL}pages/community.html#fanart">Fanart</a>
                <a href="${BASE_URL}pages/community.html#member-content">&star; Exclusive</a>
            </div>
        </div>

        <div class="nav-dropdown">
            <a href="${BASE_URL}pages/forums.html">
                <div id="forums-link" class="nav-menu-button">
                    Forums
                </div>
            </a>
        </div>

        ${
            Auth.isAuthenticated() ? 
            `
            <div class="nav-dropdown" style="min-width: 100px;">
                <a href="${BASE_URL}pages/account.html">
                    <div id="account-link" class="nav-menu-button">
                        Account
                    </div>
                </a>
                <div class="nav-dropdown-content" style="min-width: 100px;">
                    <a href="${BASE_URL}index.html" id="logout-link-a"
                    >Logout </a>
                </div>
            </div>
            ` : 
            `
            <div class="nav-dropdown">
                <a href="${BASE_URL}pages/login.html">
                    <div id="login-link" class="nav-menu-button">
                        Login
                    </div>
                </a>
            </div>
            `
        }
    </div>
</nav>
    `
}