
/* =====================================
   SWEET LITTLE BAKERY
   Interactive games + Talking Friends
===================================== */

// SOUND SYSTEM

let soundOn = true;

function toggleSound() {
    soundOn = !soundOn;

    document.getElementById("soundButton").textContent =
        soundOn ? "🔊 Sound On" : "🔇 Sound Off";

    if (!soundOn && window.speechSynthesis) {
        speechSynthesis.cancel();
    }
}

function speak(message) {
    if (!soundOn || !("speechSynthesis" in window)) return;

    speechSynthesis.cancel();

    const voice = new SpeechSynthesisUtterance(message);
    voice.rate = 0.85;
    voice.pitch = 1.3;
    voice.volume = 1;

    speechSynthesis.speak(voice);
}


// TALKING FRIENDS

const friends = {
    benny: {
        name: "Benny the Bear",
        emoji: "🐻",
        greeting: "Hello little baker! Welcome to my sweet bakery! Let's make yummy treats together!"
    },

    rosie: {
        name: "Rosie the Bunny",
        emoji: "🐰",
        greeting: "Hi sweetie! I love pink cupcakes and strawberries! Can we decorate a cupcake?"
    },

    coco: {
        name: "Coco the Cat",
        emoji: "🐱",
        greeting: "Meow! I love cookies! Can you make a star-shaped cookie for me?"
    },

    freddy: {
        name: "Freddy the Frog",
        emoji: "🐸",
        greeting: "Ribbit ribbit! You are an amazing baker! Let's make something colourful!"
    }
};

function talk(friend, customMessage = null) {
    const character = friends[friend];

    document.getElementById("friendCharacter").textContent =
        character.emoji;

    document.getElementById("friendName").textContent =
        character.name;

    const message = customMessage || character.greeting;

    document.getElementById("friendText").textContent = message;

    speak(message);
}


// PAGE NAVIGATION

function showGame(game) {
    document.querySelectorAll(".game-section").forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(game).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (game === "cake") {
        talk("benny", "Welcome to the cake kitchen! First choose your favourite flavour!");
    }

    if (game === "cupcake") {
        talk("rosie", "Yay! Let's decorate some beautiful cupcakes!");
    }

    if (game === "cookies") {
        talk("coco", "Meow! Let's make some yummy cookies!");
    }

    if (game === "shop") {
        talk("freddy", "Our customers are waiting! Let's serve them!");
    }

    if (game === "home") {
        talk("benny", "Welcome back little baker! What shall we make next?");
    }
}


// STAR REWARD SYSTEM

let stars = 0;

const completed = {
    cake: false,
    cupcake: false,
    cookie: false
};

function earnStar(activity) {
    if (completed[activity]) return;

    completed[activity] = true;
    stars++;

    document.getElementById("starCount").textContent = stars;

    speak("Wonderful! You earned a shiny star!");
}


// CAKE MAKER

let cakeFlavour = "";
let cakeEmoji = "🎂";
let cakeDecorations = [];

function chooseCake(emoji, flavour) {
    cakeEmoji = emoji;
    cakeFlavour = flavour;
    cakeDecorations = [];

    document.getElementById("cakeEmoji").textContent = emoji;

    document.getElementById("cakeLabel").textContent =
        flavour + " cake selected!";

    document.getElementById("cakeDecorations").textContent =
        "Now let's add some decorations!";

    talk("benny", "Yummy! You chose a " + flavour + " cake! Let's decorate it!");
}

function decorateCake(item) {
    if (!cakeFlavour) {
        talk("benny", "Choose a cake flavour first!");
        return;
    }

    cakeDecorations.push(item);

    document.getElementById("cakeDecorations").textContent =
        cakeDecorations.join(" ");

    speak("What a beautiful decoration!");
}

function finishCake() {
    if (!cakeFlavour) {
        talk("benny", "First choose your cake flavour!");
        return;
    }

    document.getElementById("cakeLabel").textContent =
        "Your beautiful " + cakeFlavour + " cake is ready!";

    talk("benny", "Wow! Your cake looks delicious! You are a superstar baker!");

    earnStar("cake");
}

function resetCake() {
    cakeFlavour = "";
    cakeEmoji = "🎂";
    cakeDecorations = [];

    document.getElementById("cakeEmoji").textContent = "🎂";
    document.getElementById("cakeLabel").textContent =
        "Your cake is waiting!";

    document.getElementById("cakeDecorations").textContent =
        "Your decorations will appear here!";
}


// CUPCAKE DECORATOR

let frostingColor = "#ff9cbd";
let frostingName = "";
let toppings = [];

function changeFrosting(color, name) {
    frostingColor = color;
    frostingName = name;

    const cupcake = document.getElementById("cupcakeTop");

    cupcake.style.filter = "none";
    cupcake.style.background = color;
    cupcake.style.borderRadius = "50% 50% 40% 40%";
    cupcake.style.padding = "12px";
    cupcake.style.boxShadow = "inset 0 -8px 0 #00000012";

    document.getElementById("frostingLabel").textContent =
        name + " frosting selected!";

    talk("rosie", "Ooh! " + name + " frosting! My favourite!");
}

function addTopping(item) {
    toppings.push(item);

    document.getElementById("cupcakeToppings").textContent =
        toppings.join(" ");

    speak("That looks yummy!");
}

function finishCupcake() {
    if (!frostingName) {
        talk("rosie", "Choose a frosting colour first!");
        return;
    }

    document.getElementById("frostingLabel").textContent =
        "Your " + frostingName + " cupcake is ready!";

    talk("rosie", "Hooray! Your cupcake looks so pretty! I love it!");

    earnStar("cupcake");
}

function resetCupcake() {
    frostingName = "";
    toppings = [];

    const cupcake = document.getElementById("cupcakeTop");

    cupcake.style.background = "transparent";
    cupcake.style.padding = "0";
    cupcake.style.boxShadow = "none";

    document.getElementById("cupcakeToppings").textContent = "";
    document.getElementById("frostingLabel").textContent =
        "Your cupcake is waiting!";
}


// COOKIE MAKER

let selectedCookie = "";
let cookieToppings = [];

function makeCookie(shape) {
    selectedCookie = shape;
    cookieToppings = [];

    document.getElementById("cookieEmoji").textContent = shape;

    document.getElementById("cookieLabel").textContent =
        "Your cookie shape is ready!";

    document.getElementById("cookieDecorations").textContent = "";

    talk("coco", "Meow! What a cute cookie! Let's add some toppings!");
}

function cookieTopping(item) {
    if (!selectedCookie) {
        talk("coco", "First choose your cookie shape!");
        return;
    }

    cookieToppings.push(item);

    document.getElementById("cookieDecorations").textContent =
        cookieToppings.join(" ");

    speak("Yummy toppings!");
}

function finishCookie() {
    if (!selectedCookie) {
        talk("coco", "Choose a cookie shape first!");
        return;
    }

    document.getElementById("cookieLabel").textContent =
        "Your special cookie is ready!";

    talk("coco", "Meow! I love your cookie! It looks delicious!");

    earnStar("cookie");
}

function resetCookie() {
    selectedCookie = "";
    cookieToppings = [];

    document.getElementById("cookieEmoji").textContent = "🍪";
    document.getElementById("cookieLabel").textContent =
        "Pick a cookie shape!";

    document.getElementById("cookieDecorations").textContent = "";
}


// CUSTOMER SHOP

const customers = [
    {
        name: "Rosie the Bunny",
        emoji: "🐰",
        food: "Cupcake",
        foodEmoji: "🧁",
        request: "I would love a yummy cupcake!"
    },
    {
        name: "Benny the Bear",
        emoji: "🐻",
        food: "Cake",
        foodEmoji: "🎂",
        request: "Can I have a delicious cake?"
    },
    {
        name: "Coco the Cat",
        emoji: "🐱",
        food: "Cookie",
        foodEmoji: "🍪",
        request: "I would love a crunchy cookie!"
    },
    {
        name: "Freddy the Frog",
        emoji: "🐸",
        food: "Donut",
        foodEmoji: "🍩",
        request: "Can I have a yummy donut?"
    }
];

let customerIndex = 0;
let servedCustomers = 0;
let customerServed = false;

function showCustomer() {
    const customer = customers[customerIndex];

    customerServed = false;

    document.getElementById("customerEmoji").textContent =
        customer.emoji;

    document.getElementById("customerName").textContent =
        customer.name;

    document.getElementById("customerRequest").textContent =
        customer.request;

    document.getElementById("shopMessage").textContent =
        "Choose something yummy for " + customer.name + "!";

    document.querySelector(".game-section.active")?.classList.add("active");

    talk(
        customerIndex === 0 ? "rosie" :
        customerIndex === 1 ? "benny" :
        customerIndex === 2 ? "coco" : "freddy",
        customer.request
    );
}

function serveFood(emoji, foodName) {
    if (customerServed) {
        talk("benny", "Let's help the next customer!");
        return;
    }

    const customer = customers[customerIndex];

    if (foodName === customer.food) {
        customerServed = true;
        servedCustomers++;

        document.getElementById("shopMessage").textContent =
            "🎉 " + customer.name + " is very happy! " +
            customer.foodEmoji + " Thank you!";

        speak("Thank you! You are a wonderful baker!");

        stars++;
        document.getElementById("starCount").textContent = stars;

    } else {
        document.getElementById("shopMessage").textContent =
            "😊 Oops! " + customer.name + " asked for " +
            customer.food + ". Try again!";

        speak("Let's try another treat!");
    }
}

function nextCustomer() {
    customerIndex = (customerIndex + 1) % customers.length;

    showCustomer();
}


// INITIALIZE

document.addEventListener("DOMContentLoaded", function() {
    showCustomer();

    // Start on homepage without automatically speaking.
    document.getElementById("friendCharacter").textContent = "🐻";
    document.getElementById("friendName").textContent = "Benny the Bear";
    document.getElementById("friendText").textContent =
        "Hello little baker! What shall we make today?";
});
