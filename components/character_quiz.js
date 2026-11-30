// Configuration and quiz state
const quiz_score_weights = [3, 2, 1, 0, -1, -2];
const round_2_question_count = 8;
const round_2_character_quota = 4;
const round_1_keep = 12;
const round_2_keep = 4;

let current_round = 0;
let current_question = 0;
let quiz_round_2 = [];

// Rendering and navigation
function renderCharacterQuiz() {
    validateQuizData();
    initRound1Points();

    const container = document.getElementById("character-quiz");
    const section = document.createElement("section");
    section.id = "character_quiz_section";
    section.className = "main-section";
    section.innerHTML = `
        <h2 id="character-quiz-question">Want to know what character you are most like?</h2>
        <div id="start-quiz" class="column">
            <button type="button" id="start-quiz-button" class="basic">Start quiz!</button>
        </div>
        <div id="character-quiz-answer-options" class="column" hidden>
            ${[..."abcdef"].map(letter =>
        `<button type="button" id="cq_${letter}" class="basic"></button>`
    ).join("")}
        </div>
        <div id="round_1_results" class="column" hidden>
            <h3>Characters you have the most in common with</h3>
            <div id="characters-to-continue"></div>
            <hr id="round-1-devide-line" style="color:red">
            <h3>Characters you have the least in common with</h3>
            <div id="characters-eliminated"></div>
            <button type="button" id="continue-to-round-2" class="basic">Continue Quiz!</button>
        </div>
    `;
    // Replace only our own section if the component is rendered again.
    const previous = container.querySelector("#character_quiz_section");
    if (previous) previous.replaceWith(section);
    else container.appendChild(section);
    document.getElementById("start-quiz-button").onclick = startQuiz;
}

function startQuiz() {
    for (const character of quiz_result_cumulator) {
        character.points = 0;
        character.round_points = 0;
        character.round_1_points = 0;
        character.eliminated = false;
    }
    quiz_round_2 = [];
    startRound(0);
}

function startRound(round) {
    current_round = round;
    current_question = 0;
    for (const character of quiz_result_cumulator) {
        character.round_points = 0;
    }
    showQuizPanel("character-quiz-answer-options");
    getQuestion();
}

function showQuizPanel(active_id) {
    for (const id of ["start-quiz", "character-quiz-answer-options", "round_1_results"]) {
        document.getElementById(id).hidden = id !== active_id;
    }
    if (active_id == "start-quiz") {
        document.getElementById("character_quiz_section").style = "min-height:0px"
        document.getElementById("bubble1").hidden = true
        document.getElementById("bubble2").hidden = true
    } else {
        document.getElementById("character_quiz_section").style = "min-height:350px"
        document.getElementById("bubble1").hidden = false
        document.getElementById("bubble2").hidden = false
    }
}

function getQuestion() {
    const questions = current_round === 0 ? quiz_round_1 : quiz_round_2;
    if (current_question >= questions.length) {
        if (current_round === 0) endRound1();
        else endRound2();
        return;
    }

    const question = questions[current_question];
    document.getElementById("character-quiz-question").textContent = question.question;

    question.answers.forEach((answer, i) => {
        const button = document.getElementById(`cq_${"abcdef"[i]}`);
        button.textContent = answer.text;
        button.onclick = () => {
            updateResultCumulator(answer.points);
            current_question++;
            getQuestion();
        };
    });
}

function endRound1() {
    for (const character of quiz_result_cumulator) {
        character.round_1_points = character.round_points;
    }
    eliminateCharacters(round_1_keep);
    displayRoundResults("Round 1 results", "Continue Quiz!", startRound2);
}

function startRound2() {
    // Generate before resetting scores: fallback uses Round 1 results.
    quiz_round_2 = generateRound2();
    if (!quiz_round_2) {
        displayFinalResult(getRemainingCharacters());
        return;
    }
    startRound(1);
}

function endRound2() {
    eliminateCharacters(round_2_keep);
    // Round 3 does not exist yet. Provide a provisional result instead.
    displayRoundResults("Round 2 results", "Show result", () => {
        const remaining = getRemainingCharacters().sort(compareCharacters);
        const best = remaining[0];
        const winners = remaining.filter(c => compareCharacters(c, best) === 0);
        displayFinalResult(winners);
    });
}

function displayRoundResults(heading, button_text, next_action) {
    document.getElementById("character-quiz-question").textContent = heading;
    renderCharacterList("characters-to-continue", getRemainingCharacters().sort(compareCharacters));
    renderCharacterList("characters-eliminated", quiz_result_cumulator.filter(c => c.eliminated));
    const button = document.getElementById("continue-to-round-2");
    button.textContent = button_text;
    button.onclick = next_action;
    showQuizPanel("round_1_results");
}

function renderCharacterList(id, characters) {
    const container = document.getElementById(id);
    container.replaceChildren();
    for (const character of characters) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "basic";
        button.textContent = character.name;
        container.appendChild(button);
    }
}

function displayFinalResult(winners) {
    const names = winners.map(c => c.name).join(", ");
    document.getElementById("character-quiz-question").textContent =
        winners.length === 1 ? `Your closest match is ${names}!` : `Your closest matches are ${names}!`;
    const button = document.getElementById("start-quiz-button");
    button.textContent = "Play again!";
    showQuizPanel("start-quiz");
}

// Scoring and elimination
function getRemainingCharacters() {
    return quiz_result_cumulator.filter(character => !character.eliminated);
}

function compareCharacters(a, b) {
    return b.round_points - a.round_points || b.round_1_points - a.round_1_points;
}

function updateResultCumulator(points) {
    for (const character of getRemainingCharacters()) {
        const score = points[character.name] ?? 0;
        character.points += score;
        character.round_points += score;
    }
}

function assignRanking(question, name, ranking) {
    question.answers.forEach((answer, i) => {
        answer.points[name] = quiz_score_weights[ranking.indexOf("ABCDEF"[i])];
    });
}

function initRound1Points() {
    quiz_round_1.forEach((question, i) => {
        question.answers.forEach(answer => { answer.points = {}; });
        for (const character of quiz_result_cumulator) {
            assignRanking(question, character.name, round_1_profiles[character.name][i]);
        }
    });
}

function eliminateCharacters(number_to_keep) {
    const remaining = getRemainingCharacters().sort((a, b) => b.round_points - a.round_points);
    if (remaining.length <= number_to_keep) return;
    const threshold = remaining[number_to_keep - 1].round_points;
    for (const character of remaining) {
        if (character.round_points < threshold) character.eliminated = true;
    }
}

function eliminateLowestCharacter() {
    const remaining = getRemainingCharacters();
    if (remaining.length <= 1) return false;
    const lowest_score = Math.min(...remaining.map(c => c.round_points));
    const tied = remaining.filter(c => c.round_points === lowest_score);
    // Avoid systematically penalizing whichever character is first in the roster.
    tied[Math.floor(Math.random() * tied.length)].eliminated = true;
    return true;
}

// Adaptive Round 2 question selection
function generateRound2() {
    while (getRemainingCharacters().length > 1) {
        // A greedy failure is not proof that no valid selection exists.
        // Try several relevance/coverage priorities before eliminating anyone.
        for (const scarcity_power of [1, 2, 0.5, 0]) {
            const questions = selectRound2Questions(scarcity_power);
            if (questions) return questions;
        }
        eliminateLowestCharacter();
    }
    return null;
}

function selectRound2Questions(scarcity_power = 1) {
    const remaining = getRemainingCharacters();
    const needed = new Map(remaining.map(c => [c.name, round_2_character_quota]));
    const available = [...round_2_question_bank];
    const selected = [];

    while (selected.length < round_2_question_count && available.length) {
        if ([...needed.values()].every(n => n === 0)) break;

        // Calculate scarcity once per selection step, not inside every sort comparison.
        // Get the count of how many relevant characters are avalible for each of the question.
        const counts = new Map(remaining.map(c => [c.name,
        available.filter(q => q.relevant_characters[c.name]).length
        ]));
        // If a character can't get enough questions, return
        if (remaining.some(c => counts.get(c.name) < needed.get(c.name))) return null;

        if ([...needed.values()].some(n => n > round_2_question_count - selected.length)) return null;

        let best_index = -1;
        let best_score = 0;
        available.forEach((question, i) => {
            const score = getQuestionRelevancy(question, needed, counts, scarcity_power);
            if (score > best_score) {
                best_score = score;
                best_index = i;
            }
        });
        if (best_index === -1) return null;
        const [original] = available.splice(best_index, 1);
        selected.push(original);
        for (const name of needed.keys()) {
            if (needed.get(name) > 0 && original.relevant_characters[name]) {
                needed.set(name, needed.get(name) - 1);
            }
        }
    }

    if ([...needed.values()].some(n => n > 0)) return null;

    // Fill to eight when enough distinct relevant questions exist.
    while (selected.length < round_2_question_count) {
        const index = available.findIndex(q => remaining.some(c => q.relevant_characters[c.name]));
        if (index < 0) break;
        selected.push(available.splice(index, 1)[0]);
    }

    // Assign each character its four most relevant selected questions.
    const assignments = selected.map(() => new Set());
    for (const { name } of remaining) {
        selected.map((q, i) => ({ i, profile: q.relevant_characters[name] }))
            .filter(entry => entry.profile)
            .sort((a, b) => b.profile.relevancy - a.profile.relevancy)
            .slice(0, round_2_character_quota)
            .forEach(entry => assignments[entry.i].add(name));
    }

    // Give otherwise unscored questions a scoring assignment if possible,
    // moving one assignment without changing any character's quota.
    assignments.forEach((names, i) => {
        if (names.size) return;
        let best = null;
        for (const { name } of remaining) {
            const profile = selected[i].relevant_characters[name];
            if (!profile) continue;
            assignments.forEach((other, j) => {
                if (other.size <= 1 || !other.has(name)) return;
                const loss = selected[j].relevant_characters[name].relevancy - profile.relevancy;
                if (!best || loss < best.loss) best = { name, j, loss };
            });
        }
        if (best) {
            assignments[best.j].delete(best.name);
            names.add(best.name);
        }
    });

    // Never ask a question that contributes nothing to the result.
    return selected.flatMap((original, i) => {
        if (!assignments[i].size) return [];
        const question = {
            id: original.id,
            question: original.question,
            answers: original.answers.map(answer => ({ text: answer.text, points: {} }))
        };
        for (const name of assignments[i]) {
            assignRanking(question, name, original.relevant_characters[name].ranking);
        }
        return [question];
    });
}

function getQuestionRelevancy(question, needed, counts, scarcity_power) {
    let score = 0;
    const profiles = [];
    for (const [name, quota] of needed) {
        const profile = question.relevant_characters[name];
        if (!profile || quota <= 0) continue;
        score += profile.relevancy * quota * Math.pow(quota / counts.get(name), scarcity_power);
        profiles.push(profile);
    }
    let distance = 0;
    let comparisons = 0;
    for (let i = 0; i < profiles.length; i++) {
        for (let j = i + 1; j < profiles.length; j++) {
            distance += getRankingDistance(profiles[i].ranking, profiles[j].ranking);
            comparisons++;
        }
    }
    return comparisons ? score * (1 + distance / comparisons) : score;
}

function getRankingDistance(a, b) {
    return [..."ABCDEF"].reduce((sum, letter) =>
        sum + Math.abs(a.indexOf(letter) - b.indexOf(letter)), 0) / 18;
}

// Data validation (programming errors, not normal selection failures)
function validateQuizData() {
    const names = new Set(quiz_result_cumulator.map(c => c.name));
    const validRanking = ranking => typeof ranking === "string" && [...ranking].sort().join("") === "ABCDEF";
    const validQuestion = q => typeof q.question === "string" && q.answers.length === 6 && q.answers.every(a => typeof a.text === "string");
    if (names.size !== quiz_result_cumulator.length || names.size === 0) throw new Error("Invalid character roster");
    if (!quiz_round_1.every(validQuestion)) throw new Error("Invalid Round 1 questions");
    for (const name of names) {
        const rankings = round_1_profiles[name];
        if (!rankings || rankings.length !== quiz_round_1.length || !rankings.every(validRanking)) {
            throw new Error(`Invalid Round 1 profile: ${name}`);
        }
    }
    const ids = new Set();
    for (const question of round_2_question_bank) {
        if (!validQuestion(question) || !question.id || ids.has(question.id)) throw new Error(`Invalid Round 2 question: ${question.id}`);
        ids.add(question.id);
        for (const [name, profile] of Object.entries(question.relevant_characters)) {
            if (!names.has(name) || !validRanking(profile.ranking) || !Number.isInteger(profile.relevancy) || profile.relevancy < 1 || profile.relevancy > 5) {
                throw new Error(`Invalid Round 2 profile: ${question.id} / ${name}`);
            }
        }
    }
    return true;
}
