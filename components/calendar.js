const calendar_state = {
    current_month: 1,
    selected_day: null,

    user_birthday: null,

    numeral_system: 12,

    visible_types: new Set([
        "birthday",
        "festival",
        "personal",
        "story",
        "historical"
    ]),

    spoiler_level: 0,

    restrict_years: false,
    start_year: 1203,
    end_year: 1205
};

let calendar_clock_interval = null;
const birthday_storage_key = "lysian-almanac-birthday";

// A date-only input is interpreted as midnight UTC, consistently worldwide.
function getBirthdayData(name, earth_date) {
    if (typeof name !== "string" || !name.trim() || name.trim().length > 80 ||
        typeof earth_date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(earth_date)) {
        return null;
    }
    const date = new Date(earth_date + "T00:00:00Z");
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== earth_date ||
        date > new Date()) return null;
    return { name: name.trim(), earth_date, ...earthToEmpire(date) };
}

function loadCalendarBirthday() {
    try {
        const saved = JSON.parse(localStorage.getItem(birthday_storage_key));
        return saved ? getBirthdayData(saved.name, saved.earth_date) : null;
    } catch (error) {
        return null;
    }
}


function renderCalendar() {
    const parent = document.getElementById("almanac");
    if (!parent) return;

    // Allow the calendar to be rendered again without duplicating its UI or clock.
    clearInterval(calendar_clock_interval);
    parent.replaceChildren();
    calendar_state.user_birthday = loadCalendarBirthday();

    const top_bar = document.createElement("div");
    top_bar.classList = "carousel almanac-top-bar";
    // top_bar.style = "margin-bottom: 20px";

    const empire_date_today = earthToEmpire(new Date());
    const today = document.createElement("button");
    today.type = "button";
    today.title = "Jump to today's Auropian date";
    today.addEventListener("click", () => {
        const date = earthToEmpire(new Date());
        showCalendarMonth(date.month, date.day);
    });
    today.classList = "bordered column centered padded-small none almanac-today";

    function updateTodayDisplay() {
        const now = new Date();
        const date = earthToEmpire(now);

        today.innerHTML = `
            <span class="almanac-clock">
                Today: 
                <span class="base12">${toBase12(date.day)}</span>.
                ${date.month_name}
                <span class="base12">${toBase12(date.year)}</span>
            </span>
            <span class="almanac-clock">
                Time: 
                <span class="base12">${toBase12(date.hours, 2)}:${toBase12(date.minutes, 2)}:${toBase12(date.seconds, 2)}</span>
            </span>
        `;
    }

    updateTodayDisplay();
    calendar_clock_interval = setInterval(updateTodayDisplay, 1000);

    const your_birthday = document.createElement("div");
    your_birthday.className = "bordered padded-small column centered almanac-birthday";

    function renderBirthdayPanel(edit = false, notice = "") {
        const birthday = calendar_state.user_birthday;
        your_birthday.replaceChildren();

        const status = document.createElement("p");
        status.setAttribute("role", "status");
        status.textContent = notice;
        status.hidden = !notice;

        function showNotice(message) {
            status.textContent = message;
            status.hidden = false;
        }

        if (!birthday || edit) {
            const form = document.createElement("form");
            form.className = "column centered";
            form.innerHTML = `
                <h4>Find your Lysian birthday</h4>


                <div class="carousel">
                    <div class="fancy-lable">
                    <input id="almanac-birthday-name"
                    type="text"
                    placeholder=" "
                    maxlength="80"
                    required>
                    <label for="almanac-birthday-name">Your name</label>
                    </div>
                    
                    <div class="fancy-lable">
                    <input id="almanac-your-birthday" type="date" required>
                    <label for="almanac-your-birthday">Your Earth birthday</label>
                    </div>
                </div>

                <button class="basic" type="submit">
                    Save my birthday
                </button>

                ${birthday ? `
                    <button class="basic" type="button" id="cancel-birthday">
                        Cancel
                    </button>
                ` : ''}
            `;
            const name_input = form.querySelector("#almanac-birthday-name");
            const date_input = form.querySelector("#almanac-your-birthday");
            const now = new Date();
            date_input.max = now.toISOString().slice(0, 10);
            name_input.value = birthday?.name ?? "";
            date_input.value = birthday?.earth_date ?? "";

            form.addEventListener("submit", event => {
                event.preventDefault();
                const data = getBirthdayData(name_input.value, date_input.value);
                if (!data) {
                    showNotice("Please enter your name and a valid birthday in the past or today.");
                    return;
                }
                try {
                    localStorage.setItem(birthday_storage_key, JSON.stringify({
                        name: data.name,
                        earth_date: data.earth_date
                    }));
                } catch (error) {
                    showNotice("Your browser could not save the birthday locally.");
                    return;
                }
                calendar_state.user_birthday = data;
                renderBirthdayPanel();
                showCalendarMonth(data.month, data.day);
            });
            form.querySelector("#cancel-birthday")?.addEventListener("click", () => renderBirthdayPanel());
            your_birthday.appendChild(form);
        } else {
            const jump = document.createElement("button");
            jump.type = "button";
            jump.className = "basic";
            jump.innerHTML = `
                <span class="calendar-symbol personal">★</span>
                <span class="birthday-name"></span><br>
                <span class="base12">${toBase12(birthday.day)}</span>.
                ${birthday.month_name}
                <span class="base12">${toBase12(birthday.year)}</span>
            `;
            jump.querySelector(".birthday-name").textContent = birthday.name + "'s birthday";
            jump.title = "Jump to your Lysian birthday";
            jump.addEventListener("click", () => showCalendarMonth(birthday.month, birthday.day));

            const controls = document.createElement("div");
            controls.className = "carousel";
            controls.innerHTML = `
                <button class="basic" type="button">Edit</button>
                <button class="basic" type="button">Remove</button>
            `;
            const [edit_button, remove_button] = controls.querySelectorAll("button");
            edit_button.addEventListener("click", () => renderBirthdayPanel(true));
            remove_button.addEventListener("click", () => {
                try {
                    localStorage.removeItem(birthday_storage_key);
                } catch (error) {
                    showNotice("Your browser could not remove the saved birthday.");
                    return;
                }
                calendar_state.user_birthday = null;
                renderBirthdayPanel();
                showCalendarMonth(calendar_state.current_month, calendar_state.selected_day);
            });
            your_birthday.append(jump, controls);
        }
        your_birthday.appendChild(status);
    }

    renderBirthdayPanel();

    top_bar.appendChild(today);
    top_bar.appendChild(your_birthday);

    const calendar_controls = document.createElement("div");
    const calendar_container = document.createElement("div");

    function updateShownMonth(update) {
        const month = (calendar_state.current_month - 1 + update + 12) % 12 + 1;
        showCalendarMonth(month);
    }

    // Shared entry point for initial rendering, navigation and jumping to dates.
    function showCalendarMonth(month, selected_day = null) {
        calendar_state.current_month = month;
        calendar_state.selected_day = selected_day;

        const emoji = getMonthEmoji(month);
        calendar_controls.querySelector("#calendar-month-name").innerHTML = `
            <h4>${emoji} ${empire_months[month - 1].name} ${emoji}</h4>
        `;

        const current_date = earthToEmpire(new Date());
        getMonthDaysHTML({
            month,
            day: month === current_date.month ? current_date.day : null
        }, calendar_container);

        renderCalendarEvents();
    }

    calendar_controls.classList = "carousel padded-small";

    calendar_controls.innerHTML = `
        <div>
            <button class="basic" type="button" id="previous-month">
                &#9664;
            </button>
        </div>

        <div id="calendar-month-name"></div>

        <div>
            <button class="basic" type="button" id="next-month">
                &#9654;
            </button>
        </div>
    `;

    calendar_controls.querySelector("#previous-month")
        .addEventListener("click", () => updateShownMonth(-1));

    calendar_controls.querySelector("#next-month")
        .addEventListener("click", () => updateShownMonth(1));

    calendar_container.classList = "bordered padded-small";
    calendar_container.style = `
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 20px;
    `;

    const calendar_events_container = document.createElement("div");
    calendar_events_container.id = "calendar-events";
    calendar_events_container.classList = "column padded-small";

    parent.appendChild(calendar_controls);
    parent.appendChild(top_bar);
    parent.appendChild(calendar_container);
    parent.appendChild(calendar_events_container);

    showCalendarMonth(empire_date_today.month);
}


// HELPER FUNCTIONS

function getMonthEmoji(month) {
    switch (empire_months[month - 1].season) {
        case "Spring": return "🌸";
        case "Summer": return "☀️";
        case "Autumn": return "🍂";
        case "Winter": return "❄️";
    }
    return "";
}


function getEventSymbol(type) {
    const symbols = {
        birthday: "♔",
        festival: "✦",
        historical: "❖",
        story: "§",
        personal: "★"
    };

    return symbols[type] ?? "";
}

function getDaySymbols(events, day) {
    const relevant_events = events.filter(e => e.day === day);

    return relevant_events.map(e => `
        <span class="calendar-symbol ${e.type}">
            ${getEventSymbol(e.type)}
        </span>
    `).join("");
}


function renderCalendarEvents() {
    const parent = document.getElementById("calendar-events");
    const event_carousel = document.createElement("div");
    event_carousel.classList = "carousel"; 

    const month =
        empire_months[calendar_state.current_month - 1];

    const selected_day = calendar_state.selected_day;

    let events = getVisibleCalendarEvents();

    if (selected_day !== null) {
        events = events.filter(e => e.day === selected_day);
    }

    parent.innerHTML = `
        <h3>
            ${selected_day === null
                ? `Events in ${month.name}`
                : `Events on ${toBase12(selected_day)}. ${month.name}`
            }
        </h3>
    `;

    if (events.length === 0) {
        const message = document.createElement("p");

        message.textContent = selected_day === null
            ? "No events this month."
            : "No events on this day.";

        parent.appendChild(message);
        return;
    }

    for (const event of events) {
        event_carousel.appendChild(getCalendarEventHTML(event));
    }
    parent.appendChild(event_carousel);
}

function getCalendarEventHTML(event) {
    const container = document.createElement("div");

    container.classList = "calendar-event bordered padded-small";

    const month = empire_months[event.month - 1];

    container.innerHTML = `
        <div class="calendar-event-date">
            <p class="base12">
                ${toBase12(event.day)}
            </p>

            <span class="calendar-symbol ${event.type}">
                ${getEventSymbol(event.type)}
            </span>
        </div>

        <div class="calendar-event-info">
            <h4></h4>

            <p>
                ${toBase12(event.day)}. ${month.name}
                ${getEventYearInfo(event)}
            </p>

            ${event.description
                ? `<p>${event.description}</p>`
                : ""
            }
        </div>
    `;

    container.querySelector("h4").textContent = event.name;
    return container;
}


function getEventYearInfo(event) {
    if (event.type === "birthday" ||
        event.type === "personal") {

        return event.year != null
            ? `— Born in ${toBase12(event.year)}`
            : "";
    }

    if (event.repeat_interval > 1) {
        return `— Every ${toBase12(event.repeat_interval)} years`;
    }

    if (event.recurring) {
        return "— Annual event";
    }

    if (event.year != null) {
        return toBase12(event.year);
    }

    return "";
}


function getMonthDaysHTML(date, element) {
    const month = date.month;
    calendar_state.current_month = month;
    const events = getVisibleCalendarEvents();
    element.replaceChildren();

    function updateDayButton(button, day) {
        const selected = calendar_state.selected_day === day;
        const border = selected ? "bordered-orange" : getDayBorderColor(events, day);
        button.className = border + " padded-small column centered none";
        button.setAttribute("aria-pressed", String(selected));
    }

    for (let day = 1; day <= empire_months[month - 1].days; day++) {
        const day_button = document.createElement("button");
        day_button.type = "button";
        updateDayButton(day_button, day);

        if (date.day === day) {
            day_button.style.backgroundColor = "rgb(255, 239, 195)";
            day_button.setAttribute("aria-current", "date");
        }

        day_button.addEventListener("click", () => {
            calendar_state.selected_day =
                calendar_state.selected_day === day ? null : day;

            element.querySelectorAll("button").forEach((button, index) => {
                updateDayButton(button, index + 1);
            });
            renderCalendarEvents();
        });

        day_button.innerHTML = `
            <p class="base12">${toBase12(day)}</p>
            <div class="calendar-day-symbols">
                ${getDaySymbols(events, day)}
            </div>
        `;
        element.appendChild(day_button);
    }
}

function getDayBorderColor(events, day) {
    const relevant_events = events.filter(e => e.day === day);
    if (relevant_events.some(e => e.type === "personal")) return "bordered-orange";
    if (relevant_events.some(e => e.type === "birthday")) return "bordered-red";
    if (relevant_events.some(e => e.type === "festival")) return "bordered-green";
    if (relevant_events.some(e => e.type === "historical")) return "bordered-purple";
    return "bordered";
}


function getVisibleCalendarEvents() {
    const events = [...empire_calendar_events];
    const birthday = calendar_state.user_birthday;
    if (birthday) {
        events.push({
            id: "user-birthday",
            name: birthday.name + "'s birthday",
            type: "personal",
            day: birthday.day,
            month: birthday.month,
            year: birthday.year,
            recurring: true,
            spoiler_level: 0,
            description: "Your Earth birthday converted to the Lysian calendar."
        });
    }
    return events.filter(event => {

        if (event.month !== calendar_state.current_month) {
            return false;
        }

        if (!calendar_state.visible_types.has(event.type)) {
            return false;
        }

        if (event.spoiler_level > calendar_state.spoiler_level) {
            return false;
        }

        if (calendar_state.restrict_years && event.repeat_interval > 1 && event.year != null) {
            const first_occurrence = event.year + Math.ceil(
                (calendar_state.start_year - event.year) / event.repeat_interval
            ) * event.repeat_interval;
            if (first_occurrence > calendar_state.end_year) return false;
        }

        if (
            calendar_state.restrict_years &&
            !event.recurring
        ) {
            if (
                event.year < calendar_state.start_year ||
                event.year > calendar_state.end_year
            ) {
                return false;
            }
        }

        return true;

    }).sort((a, b) => a.day - b.day);
}

function earthToEmpire(date) {

    if (!(date instanceof Date) || isNaN(date.getTime())) {
        throw new Error("Invalid Earth date");
    }

    const elapsed_ms =
        date.getTime() - earth_ref_date.getTime();

    const elapsed_empire_days =
        Math.floor(elapsed_ms / empire_day_ms);

    // Calculate the time elapsed within the current day
    const time_of_day =
        elapsed_ms - elapsed_empire_days * empire_day_ms;

    const hours = Math.floor(time_of_day / hour_ms);
    const minutes = Math.floor(time_of_day / 60000) % 60;
    const seconds = Math.floor(time_of_day / 1000) % 60;

    // Calculate the calendar date
    const absolute_day =
        empire_ref_day - 1 + elapsed_empire_days;

    const year_offset =
        Math.floor(absolute_day / empire_year_days);

    const year = empire_ref_year + year_offset;

    let day_of_year =
        absolute_day - year_offset * empire_year_days;

    for (const month of empire_months) {

        if (day_of_year < month.days) {
            return {
                day: day_of_year + 1,
                month: month.id,
                month_name: month.name,
                season: month.season,
                year: year,

                hours: hours,
                minutes: minutes,
                seconds: seconds
            };
        }

        day_of_year -= month.days;
    }
}

function empireToEarth(day, month, year) {

    const month_data = empire_months.find(
        m => m.id === month
    );

    if (!month_data || day < 1 || day > month_data.days) {
        throw new Error("Invalid Empire date");
    }

    const empire_day = empireDayOfYear(month, day);

    const days_since_ref =
        (empire_day - empire_ref_day) +
        (year - empire_ref_year) * empire_year_days;

    return new Date(
        earth_ref_date.getTime() +
        days_since_ref * empire_day_ms
    );
}

function toBase12(number, padding = 0) {
    return number
        .toString(12)
        .toUpperCase()
        .padStart(padding, "0");
}


function empireDayOfYear(month_id, day) {
    let total = 0;
    for (const month of empire_months) {
        if (month.id === month_id) {
            return total + day;
        }

        total += month.days;
    }
    throw new Error("Unknown Empire month: " + month_id);
}