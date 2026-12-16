
// ========================================
// WILDLIFE EXPLORER 2.0
// THREE-CATEGORY WILDLIFE QUIZ
// ========================================

const quizCategories = {

    // ------------------------------------
    // CATEGORY 1: ANIMAL KNOWLEDGE
    // ------------------------------------

    animals: {
        title: "Animal Knowledge",
        questions: [
            {
                question: "Which animal is known as the fastest land animal?",
                answers: ["Lion", "Cheetah", "Leopard", "Gazelle"],
                correct: 1,
                explanation: "The cheetah is the fastest land animal, reaching very high speeds in short bursts."
            },
            {
                question: "What is the largest animal on Earth?",
                answers: ["African Elephant", "Whale Shark", "Blue Whale", "Giraffe"],
                correct: 2,
                explanation: "The blue whale is the largest animal known to have ever lived."
            },
            {
                question: "Which animal can change its skin color?",
                answers: ["Cheetah", "Chameleon", "Crocodile", "Kangaroo"],
                correct: 1,
                explanation: "Chameleons change color for communication, temperature regulation, and camouflage."
            },
            {
                question: "What do giant pandas primarily eat?",
                answers: ["Fish", "Insects", "Bamboo", "Grass"],
                correct: 2,
                explanation: "Giant pandas primarily eat bamboo, despite belonging to the order Carnivora."
            },
            {
                question: "Which animal has three hearts?",
                answers: ["Dolphin", "Octopus", "Sea Turtle", "Shark"],
                correct: 1,
                explanation: "An octopus has three hearts: two pump blood through its gills, and one pumps blood to the rest of its body."
            },
            {
                question: "Where do polar bears naturally live?",
                answers: ["Antarctica", "The Arctic", "Africa", "South America"],
                correct: 1,
                explanation: "Polar bears live in the Arctic, where they depend on sea ice for important parts of their lives."
            },
            {
                question: "Which bird is famous for imitating human speech?",
                answers: ["Penguin", "Eagle", "Parrot", "Ostrich"],
                correct: 2,
                explanation: "Many parrot species can imitate human speech and other sounds."
            },
            {
                question: "Where are Komodo dragons naturally found?",
                answers: ["Arctic tundra", "Indonesian islands", "Amazon rainforest", "African savanna"],
                correct: 1,
                explanation: "Komodo dragons are native to several Indonesian islands."
            },
            {
                question: "Which animal is a marsupial?",
                answers: ["Elephant", "Kangaroo", "Tiger", "Giraffe"],
                correct: 1,
                explanation: "Kangaroos are marsupials. Their young continue developing in a pouch after birth."
            },
            {
                question: "What do whale sharks primarily eat?",
                answers: ["Large fish", "Seals", "Plankton and small organisms", "Squid only"],
                correct: 2,
                explanation: "Whale sharks are filter feeders that consume plankton and other small organisms."
            }
        ]
    },

    // ------------------------------------
    // CATEGORY 2: HABITATS & ECOSYSTEMS
    // ------------------------------------

    habitats: {
        title: "Habitats & Ecosystems",
        questions: [
            {
                question: "Which habitat receives very high rainfall and has dense vegetation?",
                answers: ["Desert", "Tropical rainforest", "Arctic tundra", "Grassland"],
                correct: 1,
                explanation: "Tropical rainforests receive abundant rainfall and support dense vegetation and remarkable biodiversity."
            },
            {
                question: "What is the largest habitat on Earth?",
                answers: ["Desert", "Forest", "Ocean", "Grassland"],
                correct: 2,
                explanation: "The ocean covers most of Earth's surface and is the planet's largest habitat."
            },
            {
                question: "Which habitat is characterized by grasses and scattered trees?",
                answers: ["Savanna", "Coral reef", "Tundra", "Deep ocean"],
                correct: 0,
                explanation: "Savannas are grassland ecosystems with scattered trees and seasonal rainfall."
            },
            {
                question: "What is a coral reef primarily built from?",
                answers: ["Sand", "Rock", "Coral skeletons", "Seaweed"],
                correct: 2,
                explanation: "Coral reefs are built over time from the calcium carbonate skeletons of coral animals."
            },
            {
                question: "Which animal is especially adapted to living in the Arctic?",
                answers: ["Camel", "Polar bear", "Toucan", "Jaguar"],
                correct: 1,
                explanation: "Polar bears have thick fur and insulating body fat that help them survive in the Arctic."
            },
            {
                question: "What is the main role of producers in a food chain?",
                answers: ["Hunt other animals", "Break down rocks", "Make their own food", "Eat only insects"],
                correct: 2,
                explanation: "Producers such as plants use sunlight to make food, forming the foundation of many food chains."
            },
            {
                question: "Which habitat is home to many amphibians such as frogs and salamanders?",
                answers: ["Wetlands", "Open desert", "Polar ice sheets", "Dry dunes"],
                correct: 0,
                explanation: "Wetlands provide water and suitable conditions for many amphibians, although species also occupy other habitats."
            },
            {
                question: "What is biodiversity?",
                answers: ["The temperature of a habitat", "The variety of life in an area", "The size of an animal", "The amount of rainfall"],
                correct: 1,
                explanation: "Biodiversity describes the variety of living organisms in an area or across the planet."
            },
            {
                question: "Which ecosystem is found in shallow coastal waters and supports many young marine animals?",
                answers: ["Mangrove forest", "Arctic tundra", "Desert", "Alpine meadow"],
                correct: 0,
                explanation: "Mangrove forests provide important shelter and nursery habitats for many coastal species."
            },
            {
                question: "Why are forests important to ecosystems?",
                answers: ["They provide no animal habitat", "They only produce rocks", "They support biodiversity and store carbon", "They prevent all natural disasters"],
                correct: 2,
                explanation: "Forests support many species, store carbon, help regulate water cycles, and provide important ecosystem services."
            }
        ]
    },

    // ------------------------------------
    // CATEGORY 3: CONSERVATION CHALLENGE
    // ------------------------------------

    conservation: {
        title: "Conservation Challenge",
        questions: [
            {
                question: "What does the IUCN Red List help people understand?",
                answers: ["Animal speed", "Species extinction risk", "Animal weight", "Daily weather"],
                correct: 1,
                explanation: "The IUCN Red List assesses the global extinction risk of species."
            },
            {
                question: "Which of these is a major threat to wildlife?",
                answers: ["Habitat destruction", "Responsible ecotourism", "Habitat restoration", "Wildlife research"],
                correct: 0,
                explanation: "Habitat destruction can reduce available food, shelter, and breeding areas for wildlife."
            },
            {
                question: "What does the conservation category 'Endangered' indicate?",
                answers: ["A species is common everywhere", "A species faces a very high risk of extinction in the wild", "A species is already extinct", "A species lives only in water"],
                correct: 1,
                explanation: "Endangered is an IUCN Red List category indicating a very high risk of extinction in the wild."
            },
            {
                question: "Which action can help reduce plastic pollution?",
                answers: ["Using more disposable plastic", "Leaving trash outdoors", "Reducing single-use plastics", "Dumping waste into rivers"],
                correct: 2,
                explanation: "Reducing single-use plastics and disposing of waste responsibly can help limit pollution."
            },
            {
                question: "What is habitat fragmentation?",
                answers: ["Connecting all forests", "Breaking large habitats into smaller separated areas", "Increasing rainfall", "A type of animal migration"],
                correct: 1,
                explanation: "Habitat fragmentation divides continuous habitats into smaller, separated patches that can isolate wildlife populations."
            },
            {
                question: "Which of these animals is listed as Endangered on our Conservation Insights page?",
                answers: ["Cheetah", "Jaguar", "Komodo dragon", "None of these"],
                correct: 2,
                explanation: "The Komodo dragon is classified as Endangered on our Conservation Insights page."
            },
            {
                question: "What is poaching?",
                answers: ["Planting native trees", "Illegal hunting or capturing of wildlife", "Studying animal behavior", "Restoring wetlands"],
                correct: 1,
                explanation: "Poaching is the illegal hunting, capturing, or killing of wildlife."
            },
            {
                question: "Why are pollinators important?",
                answers: ["They stop all climate change", "They help many plants reproduce", "They create ocean currents", "They eliminate all pests"],
                correct: 1,
                explanation: "Pollinators such as bees and butterflies help many flowering plants reproduce, supporting ecosystems and food production."
            },
            {
                question: "Which activity can help protect local wildlife?",
                answers: ["Destroying natural habitats", "Feeding wild animals inappropriate foods", "Planting native species", "Disturbing animal nests"],
                correct: 2,
                explanation: "Native plants can provide suitable food and shelter for local wildlife."
            },
            {
                question: "What is the main goal of wildlife conservation?",
                answers: ["Remove all predators", "Protect species and their habitats", "Keep all animals in captivity", "Stop natural ecosystems from changing"],
                correct: 1,
                explanation: "Wildlife conservation aims to protect species, preserve habitats, and maintain healthy ecosystems."
            }
        ]
    }

};

// ========================================
// QUIZ STATE
// ========================================

let currentCategory = null;
let currentQuestion = 0;
let score = 0;
let answered = false;

// ========================================
// HTML ELEMENTS
// ========================================

const welcomeScreen = document.getElementById("welcomeScreen");
const categoryScreen = document.getElementById("categoryScreen");
const questionScreen = document.getElementById("questionScreen");
const resultsScreen = document.getElementById("resultsScreen");

const startButton = document.getElementById("startQuizButton");
const backButton = document.getElementById("backToWelcomeButton");
const categoryButtons = document.querySelectorAll("[data-quiz-category]");

const nextButton = document.getElementById("nextQuestionButton");
const retryButton = document.getElementById("retryQuizButton");

const questionText = document.getElementById("questionText");
const answerContainer = document.getElementById("answerContainer");

const questionCounter = document.getElementById("questionCounter");
const scoreDisplay = document.getElementById("scoreDisplay");

const progressFill = document.getElementById("progressFill");
const progressBar = document.getElementById("progressBar");

const feedbackBox = document.getElementById("feedbackBox");
const feedbackTitle = document.getElementById("feedbackTitle");
const feedbackExplanation = document.getElementById("feedbackExplanation");

const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const resultDescription = document.getElementById("resultDescription");

// ========================================
// SHOW CATEGORY SELECTION
// ========================================

function showCategories() {

    welcomeScreen.classList.add("quiz-hidden");
    questionScreen.classList.add("quiz-hidden");
    resultsScreen.classList.add("quiz-hidden");

    categoryScreen.classList.remove("quiz-hidden");

}

// ========================================
// RETURN TO WELCOME
// ========================================

function showWelcome() {

    categoryScreen.classList.add("quiz-hidden");
    welcomeScreen.classList.remove("quiz-hidden");

}

// ========================================
// START SELECTED QUIZ
// ========================================

function startQuiz(category) {

    if (!quizCategories[category]) return;

    currentCategory = category;
    currentQuestion = 0;
    score = 0;

    categoryScreen.classList.add("quiz-hidden");
    resultsScreen.classList.add("quiz-hidden");
    questionScreen.classList.remove("quiz-hidden");

    showQuestion();

}

// ========================================
// DISPLAY QUESTION
// ========================================

function showQuestion() {

    answered = false;

    const questions = quizCategories[currentCategory].questions;
    const question = questions[currentQuestion];

    questionCounter.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;

    questionText.textContent = question.question;

    answerContainer.innerHTML = "";

    feedbackBox.classList.add("quiz-hidden");
    feedbackBox.classList.remove("incorrect-feedback");

    nextButton.classList.add("quiz-hidden");

    const progress = (currentQuestion / questions.length) * 100;

    progressFill.style.width = `${progress}%`;
    progressBar.setAttribute("aria-valuenow", currentQuestion);

    question.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "quiz-answer";
        button.textContent = answer;

        button.addEventListener("click", function() {
            selectAnswer(index);
        });

        answerContainer.appendChild(button);

    });

}

// ========================================
// CHECK ANSWER
// ========================================

function selectAnswer(selectedIndex) {

    if (answered) return;

    answered = true;

    const question =
        quizCategories[currentCategory].questions[currentQuestion];

    const buttons = answerContainer.querySelectorAll(".quiz-answer");

    const isCorrect = selectedIndex === question.correct;

    if (isCorrect) {
        score++;
    }

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("correct");
        } else if (index === selectedIndex && !isCorrect) {
            button.classList.add("incorrect");
        }

    });

    feedbackBox.classList.remove("quiz-hidden");

    if (isCorrect) {

        feedbackTitle.textContent = "✓ Correct answer!";
        feedbackBox.classList.remove("incorrect-feedback");

    } else {

        feedbackTitle.textContent = "Not quite!";
        feedbackBox.classList.add("incorrect-feedback");

    }

    feedbackExplanation.textContent = question.explanation;

    scoreDisplay.textContent = `Score: ${score}`;

    nextButton.classList.remove("quiz-hidden");

    const total = quizCategories[currentCategory].questions.length;

    nextButton.textContent =
        currentQuestion === total - 1
            ? "View Results →"
            : "Next Question →";

}

// ========================================
// NEXT QUESTION
// ========================================

function nextQuestion() {

    if (!answered) return;

    currentQuestion++;

    const total = quizCategories[currentCategory].questions.length;

    if (currentQuestion < total) {
        showQuestion();
    } else {
        showResults();
    }

}

// ========================================
// RESULTS SCREEN
// ========================================

function showResults() {

    questionScreen.classList.add("quiz-hidden");
    resultsScreen.classList.remove("quiz-hidden");

    const total = quizCategories[currentCategory].questions.length;

    finalScore.textContent = `${score}/${total}`;

    progressFill.style.width = "100%";
    progressBar.setAttribute("aria-valuenow", total);

    if (score === total) {

        resultMessage.textContent = "Wildlife Expert! 🏆";

        resultDescription.textContent =
            "Perfect score! You have incredible knowledge of this topic.";

    } else if (score >= 7) {

        resultMessage.textContent = "Excellent Work! 🌟";

        resultDescription.textContent =
            "You know a lot about this topic! Keep exploring and learning.";

    } else if (score >= 4) {

        resultMessage.textContent = "Good Effort! 🌿";

        resultDescription.textContent =
            "You're building your knowledge. There's always more to discover!";

    } else {

        resultMessage.textContent = "Keep Exploring! 🐾";

        resultDescription.textContent =
            "Every expert starts somewhere. Explore Wildlife Explorer and try again!";

    }

}

// ========================================
// EVENT LISTENERS
// ========================================

startButton.addEventListener("click", showCategories);

backButton.addEventListener("click", showWelcome);

categoryButtons.forEach(button => {

    button.addEventListener("click", function() {

        const category = button.dataset.quizCategory;

        startQuiz(category);

    });

});

nextButton.addEventListener("click", nextQuestion);

retryButton.addEventListener("click", showCategories);
