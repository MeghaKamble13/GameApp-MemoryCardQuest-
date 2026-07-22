const board = document.getElementById("board");
const status = document.getElementById("status");
let flippedCards = [];
let moves = 0;
let time = 0;
let timerInterval;
let currentLevel = "easy";
let currentTheme = "fruits";

function startGame(level, theme) {
  currentLevel = level;
  currentTheme = theme;
  board.innerHTML = "";
  flippedCards = [];
  moves = 0;
  time = 0;
  status.innerText = "Moves: 0";
  document.getElementById("timer").innerText = "Time: 0s";
  document.getElementById("nextLevelBtn").style.display = "none";
  document.getElementById("restartBtn").style.display = "none";
  document.getElementById("mainMenuBtn").style.display = "none";
  document.getElementById("celebration").style.display = "none";
  clearInterval(timerInterval);

  // Grid size by level
  let size;
  if (level === "easy") size = 2;
  else if (level === "medium") size = 4;
  else if (level === "hard") size = 6;
  else size = 8; // Expert

  board.style.gridTemplateColumns = `repeat(${size}, 100px)`;

  // Generate card values by theme
  let pairs = (size * size) / 2;
  let cardValues = [];

  if (theme === "fruits") {
    let fruits = ["🍎","🍌","🍇","🍊","🍉","🍓","🥭","🍍","🥝","🍒"];
    for (let i = 0; i < pairs; i++) {
      cardValues.push(fruits[i % fruits.length], fruits[i % fruits.length]);
    }
  } else if (theme === "animals") {
    let animals = ["🐶","🐱","🦁","🐯","🐼","🐸","🐧","🐦","🐴","🐢"];
    for (let i = 0; i < pairs; i++) {
      cardValues.push(animals[i % animals.length], animals[i % animals.length]);
    }
  } else if (theme === "numbers") {
    for (let i = 1; i <= pairs; i++) {
      cardValues.push(i.toString(), i.toString());
    }
  } else if (theme === "words") {
    let words = ["Code","Game","Play","Win","Logic","Match","Pair","Fun","Tech","Quiz"];
    for (let i = 0; i < pairs; i++) {
      cardValues.push(words[i % words.length], words[i % words.length]);
    }
  }

  // Shuffle
  cardValues.sort(() => 0.5 - Math.random());

  // Create cards
  cardValues.forEach(value => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.value = value;
    card.innerText = "?";
    card.addEventListener("click", () => flipCard(card));
    board.appendChild(card);
  });

  // Start timer
  timerInterval = setInterval(() => {
    time++;
    document.getElementById("timer").innerText = "Time: " + time + "s";
  }, 1000);
}

function flipCard(card) {
  if (flippedCards.length < 2 && !card.classList.contains("flipped")) {
    card.classList.add("flipped");
    card.innerText = card.dataset.value;
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      moves++;
      status.innerText = "Moves: " + moves;
      checkMatch();
    }
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;
  if (card1.dataset.value === card2.dataset.value) {
    flippedCards = [];
    checkWin();
  } else {
    setTimeout(() => {
      card1.classList.remove("flipped");
      card1.innerText = "?";
      card2.classList.remove("flipped");
      card2.innerText = "?";
      flippedCards = [];
    }, 1000);
  }
}

function checkWin() {
  const allCards = document.querySelectorAll(".card");
  const allFlipped = Array.from(allCards).every(card => card.classList.contains("flipped"));
  
  if (allFlipped) {
    clearInterval(timerInterval);

    // Show celebration 🎉
    document.getElementById("celebration").style.display = "block";

    // Show buttons
    document.getElementById("nextLevelBtn").style.display = "inline-block";
    document.getElementById("restartBtn").style.display = "inline-block";
    document.getElementById("mainMenuBtn").style.display = "inline-block";
  }
}

function nextLevel() {
  if (currentLevel === "easy") startGame("medium", currentTheme);
  else if (currentLevel === "medium") startGame("hard", currentTheme);
  else if (currentLevel === "hard") startGame("expert", currentTheme);
  else alert("🏆 You’ve completed all levels!");
}

function restartGame() {
  startGame(currentLevel, currentTheme);
}

function goToMainMenu() {
  board.innerHTML = "";
  status.innerText = "Moves: 0";
  document.getElementById("timer").innerText = "Time: 0s";
  document.getElementById("celebration").style.display = "none";
  document.getElementById("nextLevelBtn").style.display = "none";
  document.getElementById("restartBtn").style.display = "none";
  document.getElementById("mainMenuBtn").style.display = "none";
  clearInterval(timerInterval);
  alert("🏠 Back to Main Menu! Select a new Level & Theme.");
}
