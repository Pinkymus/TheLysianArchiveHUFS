let current_round = 0;
let current_question = 0;

const round_1_score_weights = [3, 2, 1, 0, -1, -2];

let quiz_round_2 = [];
const round_2_question_count = 8;
const round_2_character_quota = 4;
const round_2_score_weights = [3, 2, 1, 0, -1, -2];

function renderCharacterQuiz(){
    initRound1Points();

    let character_quiz_section = document.createElement("section");
    character_quiz_section.id = "character_quiz_section"
    character_quiz_section.classList = "main-section"

    let question = document.createElement("h2");
    question.id = "character-quiz-question";
    question.textContent = "Want to know what character you are most like?"

    let start_quiz = document.createElement("div");
    start_quiz.id = "start-quiz"
    start_quiz.classList = "column";
    start_quiz.hidden = false;
    start_quiz.innerHTML = `
        <button id="start-quiz-button" class="basic"
            onclick="
                document.getElementById('start-quiz').hidden = true;
                document.getElementById('character-quiz-answer-options').hidden = false;
                startQuiz();
            "
        >Start quiz!</button>
    `;


    let answer_options = document.createElement("div");
    answer_options.id = "character-quiz-answer-options"
    answer_options.classList = "column";
    answer_options.hidden = true;
    answer_options.innerHTML = `
        <button id="cq_a" class="basic"></button>
        <button id="cq_b" class="basic"></button>
        <button id="cq_c" class="basic"></button>
        <button id="cq_d" class="basic"></button>
        <button id="cq_e" class="basic"></button>
        <button id="cq_f" class="basic"></button>
    `;

    let round_1_results = document.createElement("div");
    round_1_results.id = "round_1_results";
    round_1_results.classList = "column";
    round_1_results. hidden = true;
    round_1_results.innerHTML =  `
        <h3>Characters you have the most in commen with</h3>
        <div id="characters-to-continue"></div>
        <hr id="round-1-devide-line" style="color:red">
        <h3>Characters you have the least in commen with</h3>
        <div id="characters-eliminated"></div>
        <button id="continue-to-round-2" class="basic">Continue Quiz!</button>
    `;

    document.getElementById("character-quiz").appendChild(character_quiz_section);
    document.getElementById("character_quiz_section").appendChild(question);
    document.getElementById("character_quiz_section").appendChild(start_quiz);
    document.getElementById("character_quiz_section").appendChild(answer_options);   
    document.getElementById("character_quiz_section").appendChild(round_1_results)
}

function startQuiz(){
    current_round = 0;
    current_question = 0;
    getQuestion();
}

function startRound2() {

    const selected_questions = generateRound2();

    document.getElementById("round_1_results").hidden = true;

    // Only one character remains
    if (selected_questions === null) {
        const winner = quiz_result_cumulator.find(
            character => !character.eliminated
        );

        displayFinalResult(winner);
        return;
    }

    quiz_round_2 = selected_questions;

    current_round = 1;
    current_question = 0;

    quiz_result_cumulator.forEach(character => {
        character.round_points = 0;
    });

    document.getElementById(
        "character-quiz-answer-options"
    ).hidden = false;

    getQuestion();
}

function generateRound2() {

    while (true) {

        const remaining = quiz_result_cumulator.filter(
            character => !character.eliminated
        );

        if (remaining.length <= 1) {
            return null;
        }

        const selected_questions = selectRound2Questions();

        if (selected_questions !== null) {
            return selected_questions;
        }

        eliminateLowestCharacter();
    }
}

function getQuestion() {

    let questions;

    switch (current_round) {
        case 0:
            questions = quiz_round_1;
            break;

        case 1:
            questions = quiz_round_2;
            break;

        default:
            return;
    }

    if (current_question >= questions.length) {

        switch (current_round) {
            case 0:
                endRound1();
                break;

            case 1:
                endRound2();
                break;
        }

        return;
    }

    let question = questions[current_question];
    let answers = question.answers;

    document.getElementById("character-quiz-question")
        .textContent = question.question;

    const letters = "abcdef";

    for (let i = 0; i < answers.length; i++) {

        let button = document.getElementById(`cq_${letters[i]}`);

        button.textContent = answers[i].text;

        button.onclick = () => {
            updateResultCumulator(answers[i].points);
            getQuestion();
        };
    }

    current_question++;
}

function endRound1() {
    
    eliminateCharacters(12);

    let continue_character = document.getElementById("characters-to-continue");
    continue_character.innerHTML = [...quiz_result_cumulator].map((character) => {
        if(!character.eliminated){
            return `<button class="basic">${character.name}</button>`
        }
    }).join("");;

    let eliminated_character = document.getElementById("characters-eliminated");
    eliminated_character.innerHTML = [...quiz_result_cumulator].map((character) => {
        if(character.eliminated){
            return `<button class="basic">${character.name}</button>`;
        }
    }).join("");

    document.getElementById("continue-to-round-2").onclick =
    startRound2;

    document.getElementById("round_1_results").hidden = false;;
    document.getElementById("character-quiz-answer-options").hidden = true;

}

function endRound2() {
    
    eliminateCharacters(4);

    let continue_character = document.getElementById("characters-to-continue");
    continue_character.innerHTML = [...quiz_result_cumulator].map((character) => {
        if(!character.eliminated){
            return `<button class="basic">${character.name}</button>`
        }
    }).join("");;

    let eliminated_character = document.getElementById("characters-eliminated");
    eliminated_character.innerHTML = [...quiz_result_cumulator].map((character) => {
        if(character.eliminated){
            return `<button class="basic">${character.name}</button>`;
        }
    }).join("");

    document.getElementById("continue-to-round-2").onclick =
    startRound2;

    document.getElementById("round_1_results").hidden = false;;
    document.getElementById("character-quiz-answer-options").hidden = true;

}

function updateResultCumulator(points) {
    for (const [name, score] of Object.entries(points)) {

        let character = quiz_result_cumulator.find(
            character => character.name === name
        );

        if (character && !character.eliminated) {
            character.points += score;
            character.round_points += score;
        }
    }
}


function selectRound2Questions() {

    const remaining_characters = quiz_result_cumulator.filter(
        character => !character.eliminated
    );

    const questions_needed = new Map(
        remaining_characters.map(character => [
            character.name,
            round_2_character_quota
        ])
    );

    let available_questions = [...round_2_question_bank];
    let selected_questions = [];

    while (
        selected_questions.length < round_2_question_count &&
        available_questions.length > 0
    ) {

        // Find the most relevant remaining question
        available_questions.sort((a, b) =>
            getQuestionRelevancy(
                b,
                remaining_characters,
                questions_needed,
                available_questions
            ) -
            getQuestionRelevancy(
                a,
                remaining_characters,
                questions_needed,
                available_questions
            )
        );

        const original_question = available_questions.shift();

        const selected_question = {
            id: original_question.id,
            question: original_question.question,
            answers: original_question.answers.map(answer => ({
                text: answer.text,
                points: {}
            }))
        };

        for (const character of remaining_characters) {

            const name = character.name;

            const profile =
                original_question.relevant_characters[name];

            if (!profile || questions_needed.get(name) <= 0) {
                continue;
            }

            // Assign points based on the character's ranking
            for (let i = 0; i < 6; i++) {

                const letter = "ABCDEF"[i];

                const rank = profile.ranking.indexOf(letter);

                selected_question.answers[i].points[name] =
                    round_2_score_weights[rank];
            }

            questions_needed.set(
                name,
                questions_needed.get(name) - 1
            );
        }

        selected_questions.push(selected_question);
    }

    // Ensure every character received enough questions
    const incomplete_characters = [...questions_needed.entries()]
        .filter(([name, needed]) => needed > 0);

    if (incomplete_characters.length > 0) {

        console.warn(
            "Could not create a balanced round:",
            incomplete_characters
        );

        return null;
    }

    return selected_questions;
}

function getQuestionRelevancy(
    question,
    remaining_characters,
    questions_needed,
    available_questions
) {

    let score = 0;
    let relevant_profiles = [];

    for (const character of remaining_characters) {

        const name = character.name;
        const profile = question.relevant_characters[name];
        const needed = questions_needed.get(name);

        if (!profile || needed <= 0) {
            continue;
        }

        const available_count = available_questions.filter(
            q => q.relevant_characters[name]
        ).length;

        // Prioritize characters with fewer remaining opportunities
        const scarcity = needed / available_count;

        score += profile.relevancy * needed * scarcity;

        relevant_profiles.push(profile);
    }

    // Reward questions that distinguish between characters
    let distance = 0;
    let comparisons = 0;

    for (let i = 0; i < relevant_profiles.length; i++) {
        for (let j = i + 1; j < relevant_profiles.length; j++) {

            distance += getRankingDistance(
                relevant_profiles[i].ranking,
                relevant_profiles[j].ranking
            );

            comparisons++;
        }
    }

    if (comparisons > 0) {
        score *= 1 + distance / comparisons;
    }

    return score;
}


function getRankingDistance(ranking_a, ranking_b) {

    let distance = 0;

    for (const letter of "ABCDEF") {
        distance += Math.abs(
            ranking_a.indexOf(letter) -
            ranking_b.indexOf(letter)
        );
    }

    return distance / 18;
}

function eliminateCharacters(number_to_keep) {

    const remaining = quiz_result_cumulator
        .filter(character => !character.eliminated)
        .sort((a, b) => b.round_points - a.round_points);

    if (remaining.length <= number_to_keep) {
        return;
    }

    const threshold = remaining[number_to_keep - 1].round_points;

    remaining.forEach(character => {
        if (character.round_points < threshold) {
            character.eliminated = true;
        }
    });
}

function eliminateLowestCharacter() {

    const remaining = quiz_result_cumulator
        .filter(character => !character.eliminated)
        .sort((a, b) => a.round_points - b.round_points);

    if (remaining.length <= 1) {
        return false;
    }

    remaining[0].eliminated = true;

    console.log(
        "Eliminated due to insufficient question coverage:",
        remaining[0].name
    );

    return true;
}
