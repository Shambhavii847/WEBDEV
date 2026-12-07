
/* =================================
   MY LITTLE GARDEN - JAVASCRIPT
================================= */

// SOUND SETTINGS

let soundOn = true;

function toggleSound() {
    soundOn = !soundOn;

    document.getElementById("soundBtn").textContent =
        soundOn ? "🔊 Sound On" : "🔇 Sound Off";

    if (!soundOn && window.speechSynthesis) {
        speechSynthesis.cancel();
    }
}

function speak(text) {
    if (!soundOn || !("speechSynthesis" in window)) return;

    speechSynthesis.cancel();

    let speech = new SpeechSynthesisUtterance(text);
    speech.rate = 0.85;
    speech.pitch = 1.3;

    speechSynthesis.speak(speech);
}


// PAGE NAVIGATION

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (pageId === "learn") displayFoods("all");
    if (pageId === "basket") resetBasket();
    if (pageId === "sorting") resetSorting();
    if (pageId === "quiz") startQuiz();
}


// FOOD DATA

const foods = [
    { name: "Apple", emoji: "🍎", type: "fruit", color: "red" },
    { name: "Banana", emoji: "🍌", type: "fruit", color: "yellow" },
    { name: "Strawberry", emoji: "🍓", type: "fruit", color: "red" },
    { name: "Grapes", emoji: "🍇", type: "fruit", color: "purple" },
    { name: "Orange", emoji: "🍊", type: "fruit", color: "orange" },
    { name: "Watermelon", emoji: "🍉", type: "fruit", color: "green" },
    { name: "Carrot", emoji: "🥕", type: "vegetable", color: "orange" },
    { name: "Broccoli", emoji: "🥦", type: "vegetable", color: "green" },
    { name: "Corn", emoji: "🌽", type: "vegetable", color: "yellow" },
    { name: "Tomato", emoji: "🍅", type: "vegetable", color: "red" },
    { name: "Eggplant", emoji: "🍆", type: "vegetable", color: "purple" },
    { name: "Potato", emoji: "🥔", type: "vegetable", color: "brown" }
];


// LEARNING GAME

function displayFoods(category) {
    const grid = document.getElementById("foodGrid");
    grid.innerHTML = "";

    const filteredFoods = category === "all"
        ? foods
        : foods.filter(food => food.type === category);

    filteredFoods.forEach(food => {
        const card = document.createElement("button");
        card.className = "food-card";

        card.innerHTML = `
            <span class="food-emoji">${food.emoji}</span>
            <span class="food-name">${food.name}</span>
        `;

        card.addEventListener("click", () => {
            speak(food.name);
        });

        grid.appendChild(card);
    });
}


// BASKET GAME

let basketCount = 0;
let basketContents = [];

function createBasket() {
    const grid = document.getElementById("basketFoods");
    grid.innerHTML = "";

    const fruits = foods.filter(food => food.type === "fruit");

    fruits.forEach(food => {
        const card = document.createElement("button");
        card.className = "food-card";

        card.innerHTML = `
            <span class="food-emoji">${food.emoji}</span>
            <span class="food-name">${food.name}</span>
        `;

        card.addEventListener("click", () => {
            addToBasket(food);
        });

        grid.appendChild(card);
    });
}

function addToBasket(food) {
    basketCount++;
    basketContents.push(food.emoji);

    document.getElementById("basketScore").textContent = basketCount;

    document.getElementById("basketItems").textContent =
        basketContents.join("  ") + " 🎉";

    speak("Great! You collected a " + food.name);
}

function resetBasket() {
    basketCount = 0;
    basketContents = [];

    document.getElementById("basketScore").textContent = "0";
    document.getElementById("basketItems").textContent =
        "Your basket is empty!";

    createBasket();
}


// COLOR SORTING GAME

const colors = [
    { name: "red", emoji: "🔴" },
    { name: "yellow", emoji: "🟡" },
    { name: "green", emoji: "🟢" },
    { name: "orange", emoji: "🟠" },
    { name: "purple", emoji: "🟣" }
];

let currentColor = "";
let sortPoints = 0;
let sortingLocked = false;

function resetSorting() {
    sortPoints = 0;
    sortingLocked = false;

    document.getElementById("sortScore").textContent = "0";
    document.getElementById("sortMessage").textContent = "";

    nextSortingQuestion();
}

function nextSortingQuestion() {
    sortingLocked = false;

    const target = colors[Math.floor(Math.random() * colors.length)];

    currentColor = target.name;

    document.getElementById("targetColor").textContent =
        target.name.toUpperCase();

    document.getElementById("colorEmoji").textContent =
        target.emoji;

    const grid = document.getElementById("sortingGrid");
    grid.innerHTML = "";

    const correctFoods = foods.filter(
        food => food.color === currentColor
    );

    const otherFoods = foods.filter(
        food => food.color !== currentColor
    );

    const options = [
        correctFoods[Math.floor(Math.random() * correctFoods.length)],
        ...shuffleArray(otherFoods).slice(0, 3)
    ];

    shuffleArray(options).forEach(food => {
        const card = document.createElement("button");
        card.className = "food-card";

        card.innerHTML = `
            <span class="food-emoji">${food.emoji}</span>
            <span class="food-name">${food.name}</span>
        `;

        card.addEventListener("click", () => {
            checkColor(food, card);
        });

        grid.appendChild(card);
    });
}

function checkColor(food, card) {
    if (sortingLocked) return;

    if (food.color === currentColor) {
        sortingLocked = true;
        sortPoints++;

        document.getElementById("sortScore").textContent =
            sortPoints;

        document.getElementById("sortMessage").textContent =
            "🎉 Amazing! You got it right!";

        card.classList.add("correct");

        speak("Wonderful! That is correct!");

        setTimeout(nextSortingQuestion, 1500);
    } else {
        document.getElementById("sortMessage").textContent =
            "😊 Try again, little explorer!";

        speak("Try again!");
    }
}


// GARDEN GROWING GAME

let plantStage = 0;

const plantStages = [
    "🌰",
    "🌱",
    "🌿",
    "🪴",
    "🌷",
    "🌻"
];

const plantMessages = [
    "Your seed is waiting!",
    "A tiny sprout is growing!",
    "Look! A little plant!",
    "Your plant is getting bigger!",
    "A beautiful flower is coming!",
    "WOW! You grew a beautiful flower! 🌻"
];

function growPlant() {
    if (plantStage < plantStages.length - 1) {
        plantStage++;

        document.getElementById("plant").textContent =
            plantStages[plantStage];

        document.getElementById("gardenMessage").textContent =
            plantMessages[plantStage];

        speak(plantMessages[plantStage]);
    } else {
        speak("You are a wonderful gardener!");
    }
}

function resetPlant() {
    plantStage = 0;

    document.getElementById("plant").textContent = "🌰";

    document.getElementById("gardenMessage").textContent =
        plantMessages[0];
}


// QUIZ GAME

const questions = [
    {
        emoji: "🍎",
        question: "Which fruit is red?",
        options: ["Apple", "Banana", "Grapes", "Corn"],
        answer: "Apple"
    },
    {
        emoji: "🥕",
        question: "Which vegetable is orange?",
        options: ["Broccoli", "Carrot", "Potato", "Tomato"],
        answer: "Carrot"
    },
    {
        emoji: "🍌",
        question: "Which fruit is yellow?",
        options: ["Grapes", "Apple", "Banana", "Strawberry"],
        answer: "Banana"
    },
    {
        emoji: "🥦",
        question: "Which vegetable is green?",
        options: ["Broccoli", "Carrot", "Potato", "Corn"],
        answer: "Broccoli"
    },
    {
        emoji: "🍇",
        question: "Which fruit grows in bunches?",
        options: ["Orange", "Apple", "Grapes", "Banana"],
        answer: "Grapes"
    }
];

let quizIndex = 0;
let quizPoints = 0;
let quizAnswered = false;

function startQuiz() {
    quizIndex = 0;
    quizPoints = 0;
    quizAnswered = false;

    document.getElementById("quizScore").textContent = "0";
    document.getElementById("nextQuestion").style.display = "none";
    document.getElementById("nextQuestion").onclick = nextQuiz;

    showQuestion();
}

function showQuestion() {
    const question = questions[quizIndex];

    quizAnswered = false;

    document.getElementById("questionNumber").textContent =
        "Question " + (quizIndex + 1) + " of " + questions.length;

    document.getElementById("quizEmoji").textContent =
        question.emoji;

    document.getElementById("quizQuestion").textContent =
        question.question;

    document.getElementById("quizMessage").textContent = "";

    document.getElementById("nextQuestion").style.display = "none";

    const optionsBox = document.getElementById("quizOptions");
    optionsBox.innerHTML = "";

    shuffleArray([...question.options]).forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(option, button);
        });

        optionsBox.appendChild(button);
    });
}

function checkAnswer(selected, button) {
    if (quizAnswered) return;

    quizAnswered = true;

    const correctAnswer = questions[quizIndex].answer;
    const buttons = document.querySelectorAll(".quiz-options button");

    buttons.forEach(btn => {
        btn.disabled = true;

        if (btn.textContent === correctAnswer) {
            btn.classList.add("correct");
        }
    });

    if (selected === correctAnswer) {
        quizPoints++;

        document.getElementById("quizScore").textContent =
            quizPoints;

        document.getElementById("quizMessage").textContent =
            "🎉 Hooray! Correct answer!";

        speak("Fantastic! You are correct!");
    } else {
        button.classList.add("wrong");

        document.getElementById("quizMessage").textContent =
            "🌻 Good try! The answer is " + correctAnswer;

        speak("Good try! The answer is " + correctAnswer);
    }

    const nextButton = document.getElementById("nextQuestion");

    nextButton.style.display = "inline-block";

    if (quizIndex === questions.length - 1) {
        nextButton.textContent = "See My Result ⭐";
    } else {
        nextButton.textContent = "Next Question ➡";
    }
}

function nextQuiz() {
    if (!quizAnswered) return;

    if (quizIndex < questions.length - 1) {
        quizIndex++;
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("questionNumber").textContent =
        "Quiz Completed!";

    document.getElementById("quizEmoji").textContent = "🏆";

    document.getElementById("quizQuestion").textContent =
        "You are a Garden Superstar!";

    document.getElementById("quizOptions").innerHTML = "";

    document.getElementById("quizMessage").textContent =
        "You got " + quizPoints + " out of " +
        questions.length + " answers correct! ⭐";

    document.getElementById("nextQuestion").textContent =
        "Play Again 🔄";

    document.getElementById("nextQuestion").onclick = startQuiz;

    speak("Congratulations! You completed the quiz!");
}


// HELPER FUNCTION

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}


// INITIALIZE WEBSITE

displayFoods("all");
