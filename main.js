let alphabet = "abcdefghijklmnopqrstuvwxyz".split("");

let words = {
    Programming: {
        easy: ["html", "css", "java", "ruby", "swift", "dart", "perl", "sql", "php", "json"],
        medium: ["angular", "react", "node js", "bootstrap", "kotlin", "laravel", "mongodb", "firebase", "flutter", "webpack"],
        hard: ["javascript", "typescript", "visual studio", "visual studio code", "github actions", "object oriented", "machine learning", "continuous integration", "version control system", "application programming interface"]
    },
    Animals: {
        easy: ["lion", "tiger", "zebra", "panda", "camel", "horse", "shark", "eagle", "otter", "goat"],
        medium: ["elephant", "giraffe", "dolphin", "kangaroo", "penguin", "flamingo", "cheetah", "octopus", "chameleon", "porcupine"],
        hard: ["sea lion", "polar bear", "red panda", "white tiger", "komodo dragon", "blue whale", "praying mantis", "golden retriever", "duck billed platypus", "bald eagle"]
    },
    Countries: {
        easy: ["egypt", "japan", "italy", "spain", "china", "india", "chile", "kenya", "libya", "syria"],
        medium: ["canada", "brazil", "france", "germany", "mexico", "morocco", "sweden", "vietnam", "portugal", "thailand"],
        hard: ["saudi arabia", "south korea", "new zealand", "united kingdom", "united states", "south africa", "czech republic", "united arab emirates", "papua new guinea", "trinidad and tobago"]
    },
    Movies: {
        easy: ["coco", "up", "cars", "avatar", "frozen", "shrek", "moana", "brave", "tangled", "jaws"],
        medium: ["inception", "titanic", "iron man", "toy story", "finding nemo", "the matrix", "black panther", "the incredibles", "spider man", "the lion king"],
        hard: ["interstellar", "avengers endgame", "the dark knight", "back to the future", "lord of the rings", "pirates of the caribbean", "harry potter and the goblet of fire", "star wars the empire strikes back"]
    },
    Sports: {
        easy: ["golf", "boxing", "rugby", "chess", "darts", "diving", "rowing", "karate", "hockey", "cycling"],
        medium: ["football", "basketball", "volleyball", "swimming", "wrestling", "badminton", "gymnastics", "athletics", "snowboarding", "weightlifting"],
        hard: ["table tennis", "ice hockey", "figure skating", "cross country running", "synchronized swimming", "formula one racing", "rhythmic gymnastics", "beach volleyball"]
    },
    Food: {
        easy: ["pizza", "sushi", "bread", "salad", "honey", "pasta", "candy", "toast", "curry", "cheese"],
        medium: ["hamburger", "spaghetti", "pancakes", "chocolate", "sandwich", "lasagna", "dumplings", "guacamole", "croissant", "meatballs"],
        hard: ["fried chicken", "ice cream sundae", "chicken shawarma", "spring rolls", "beef wellington", "peanut butter sandwich", "macaroni and cheese", "fish and chips"]
    },
    Home: {
        easy: ["bed", "chair", "table", "door", "window", "lamp", "sofa", "clock", "mirror", "stove"],
        medium: ["computer", "television", "bookshelf", "refrigerator", "microwave", "washing machine", "air conditioner", "coffee table", "dining table", "wardrobe"],
        hard: ["vacuum cleaner", "washing machine", "air conditioner", "ceiling fan", "kitchen cabinet", "water heater", "smoke detector"]
    },
    Science: {
        easy: ["atom", "cell", "gene", "acid", "orbit", "solar", "force", "energy", "matter", "vaccum"],
        medium: ["gravity", "molecule", "electron", "evolution", "ecosystem", "chemistry", "photosynthesis", "hypothesis", "bacteria", "radiation"],
        hard: ["deoxyribonucleic acid", "quantum mechanics", "theory of relativity", "natural selection", "periodic table", "nuclear fusion reaction", "artificial intelligence", "electromagnetic spectrum"]
    },
    Space: {
        easy: ["moon", "star", "mars", "comet", "orbit", "venus", "pluto", "solar", "earth", "rocket"],
        medium: ["galaxy", "asteroid", "universe", "satellite", "astronaut", "telescope", "spaceship", "meteorite", "spacecraft", "supernova"],
        hard: ["black hole", "milky way galaxy", "international space station", "solar eclipse", "big bang theory", "red giant star", "event horizon", "extraterrestrial life"]
    },
    Jobs: {
        easy: ["nurse", "actor", "baker", "pilot", "judge", "coach", "clerk", "chef", "guide", "diver"],
        medium: ["engineer", "designer", "developer", "scientist", "librarian", "architect", "electrician", "accountant", "journalist", "translator"],
        hard: ["software developer", "flight attendant", "graphic designer", "veterinary surgeon", "civil engineer", "marine biologist", "airline pilot", "police officer"]
    },
    Colors: {
        easy: ["red", "blue", "pink", "gold", "gray", "teal", "navy", "cyan", "black", "white"],
        medium: ["purple", "orange", "yellow", "maroon", "crimson", "magenta", "lavender", "turquoise", "burgundy", "charcoal"],
        hard: ["burnt orange", "midnight blue", "emerald green", "electric purple", "pastel pink", "forest green", "sky blue", "rose gold"]
    },
    Places: {
        easy: ["park", "school", "hotel", "beach", "store", "office", "garden", "museum", "airport", "hospital", "cafe", "stadium", "theater", "bakery", "church", "temple", "mosque", "zoo", "aquarium", "bridge"],
        medium: ["restaurant", "classroom", "library", "playground", "supermarket", "swimming pool", "shopping mall", "train station", "living room", "bedroom"],
        hard: ["movie theater", "conference room", "police station", "fire station", "bus station", "shopping center", "football stadium", "amusement park", "city hall", "community center"]
    }
};

// real category names, used to look up word lists
let categories = Object.keys(words);

// what shows up as buttons on the start screen: a "Random" option first, then every real category
let categoryChoices = ["Random"].concat(categories);

let myCategory = "";
let myLevel = "";
let wrong = 0;
let word = "";
let wordLetters = [];
let guessBoxes = [];

let maxWrong = 9;
let levelName = { easy: "easy", medium: "medium", hard: "hard" };

// elements
let startScreen = document.querySelector(".start-screen");
let categoryBox = document.querySelector(".category-grid");
let levelButtons = document.querySelectorAll(".difficulty-btn");
let startBtn = document.querySelector(".start-btn");

let gameScreen = document.querySelector(".game-screen");
let hangman = document.querySelector(".hangmanDrawing");
let lettersBox = document.querySelector(".letters");
let guessBox = document.querySelector(".letterGuess");
let categoryText = document.querySelector(".game-info .category span");
let levelBadge = document.querySelector(".difficulty-badge");
let restartBtn = document.querySelector(".restart-btn");

let popup = document.querySelector(".popup");
let popupTitle = document.querySelector(".popup-title");
let popupText = document.querySelector(".popup-text");
let popupBtn = document.querySelector(".popup-btn");

// one button for each category, plus a "Random" button
categoryChoices.forEach(function (cat) {
    let btn = document.createElement("button");
    btn.type = "button";
    btn.className = "category-btn";
    if (cat === "Random") {
        btn.classList.add("random-btn");
    }
    btn.textContent = cat;

    btn.onclick = function () {
        let all = document.querySelectorAll(".category-btn");
        all.forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        myCategory = cat;
        checkReady();
    };

    categoryBox.appendChild(btn);
});

levelButtons.forEach(function (btn) {
    btn.onclick = function () {
        levelButtons.forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        myLevel = btn.dataset.difficulty;
        checkReady();
    };
});

function checkReady() {
    if (myCategory && myLevel) {
        startBtn.disabled = false;
    } else {
        startBtn.disabled = true;
    }
}

startBtn.onclick = function () {
    startGame();
};

restartBtn.onclick = function () {
    gameScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
};

// picks a real category name; turns "Random" into an actual category from the list
function pickCategory() {
    if (myCategory === "Random") {
        return categories[Math.floor(Math.random() * categories.length)];
    }
    return myCategory;
}

function startGame() {
    let category = pickCategory();
    let list = words[category][myLevel];
    word = list[Math.floor(Math.random() * list.length)];
    wordLetters = word.split("");
    wrong = 0;

    hangman.className = "hangmanDrawing";

    categoryText.innerHTML = category;
    levelBadge.textContent = levelName[myLevel];
    levelBadge.className = "difficulty-badge diff-" + myLevel;

    lettersBox.innerHTML = "";
    lettersBox.classList.remove("game-over");
    alphabet.forEach(function (l) {
        let box = document.createElement("span");
        box.className = "letterBox";
        box.textContent = l;
        lettersBox.appendChild(box);
    });

    guessBox.innerHTML = "";
    wordLetters.forEach(function (l) {
        let box = document.createElement("span");
        if (l === " ") {
            box.className = "space";
        }
        guessBox.appendChild(box);
    });
    guessBoxes = document.querySelectorAll(".letterGuess span");

    startScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    popup.classList.add("hidden");
}

document.addEventListener("click", function (e) {
    if (!e.target.classList.contains("letterBox")) return;
    if (e.target.classList.contains("clicked")) return;

    e.target.classList.add("clicked");
    let clicked = e.target.textContent.toLowerCase();
    let found = false;

    wordLetters.forEach(function (l, i) {
        if (l === clicked) {
            found = true;
            guessBoxes[i].textContent = clicked;
        }
    });

    if (!found) {
        wrong++;
        hangman.classList.add("wrongAttemptNo-" + wrong);
        document.getElementById("fail").cloneNode(true).play();

        if (wrong >= maxWrong) {
            lettersBox.classList.add("game-over");
            showPopup("You lost 💀!", "The word was: " + word);
        }
    } else {
        document.getElementById("success").cloneNode(true).play();

        let done = true;
        guessBoxes.forEach(function (b) {
            if (b.textContent === "" && !b.classList.contains("space")) {
                done = false;
            }
        });

        if (done) {
            lettersBox.classList.add("game-over");
            showPopup("Congratulations 🎉!", "You guessed the word correctly, ready for a new word?");
        }
    }
});

function showPopup(title, text) {
    popupTitle.textContent = title;
    popupText.textContent = text;
    popup.classList.remove("hidden");
}

popupBtn.onclick = function () {
    startGame();
};