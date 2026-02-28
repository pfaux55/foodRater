const STORAGE_KEY = "food-rater-state-v1";
const BASE_RATING = 1200;
const K_FACTOR = 28;

const FOOD_SEEDS = [
  { name: "Pizza", emoji: "🍕", accent: "#cf4322", background: ["#ffd8a8", "#ffb703"], tagline: "Cheesy, crisp, dependable." },
  { name: "Burger", emoji: "🍔", accent: "#935116", background: ["#f4d6a0", "#d9a441"], tagline: "Stacked and saucy." },
  { name: "Sushi", emoji: "🍣", accent: "#ca3e47", background: ["#ffd5db", "#f6a6b2"], tagline: "Neat cuts, clean lines." },
  { name: "Tacos", emoji: "🌮", accent: "#b87100", background: ["#ffe29a", "#ffc44d"], tagline: "Crunch with chaos." },
  { name: "Ramen", emoji: "🍜", accent: "#d85f1b", background: ["#ffd4ba", "#f8a66a"], tagline: "Broth, heat, comfort." },
  { name: "Pancakes", emoji: "🥞", accent: "#9f6230", background: ["#ffe7ba", "#f0bc73"], tagline: "Soft stack energy." },
  { name: "Ice Cream", emoji: "🍦", accent: "#c25c89", background: ["#ffe1ef", "#ffb6d5"], tagline: "Cold and unfairly charming." },
  { name: "Salad", emoji: "🥗", accent: "#4e8f2d", background: ["#daf5be", "#a8dc73"], tagline: "Fresh, crisp, bright." },
  { name: "Fries", emoji: "🍟", accent: "#b64522", background: ["#ffd9aa", "#ffb84d"], tagline: "Golden and dangerous." },
  { name: "Donut", emoji: "🍩", accent: "#ab4d74", background: ["#ffd5ea", "#f4a6d1"], tagline: "Sweet with style." },
  { name: "Dumplings", emoji: "🥟", accent: "#8f5a2b", background: ["#f8dfc3", "#d7ab78"], tagline: "Folded flavor bombs." },
  { name: "Steak", emoji: "🥩", accent: "#8b2222", background: ["#f5c4c4", "#e89191"], tagline: "Heavyweight contender." },
  { name: "Fried Chicken", emoji: "🍗", accent: "#a44b10", background: ["#ffe0b5", "#e8aa58"], tagline: "Crunch-first logic." },
  { name: "Hot Dog", emoji: "🌭", accent: "#ba3c1e", background: ["#ffd4bf", "#f39b73"], tagline: "Messy in the right way." },
  { name: "Burrito", emoji: "🌯", accent: "#86613a", background: ["#efdbc0", "#c9a36d"], tagline: "Wrapped and loaded." },
  { name: "Popcorn", emoji: "🍿", accent: "#c7442d", background: ["#ffe7bf", "#ffcf73"], tagline: "Movie-night leverage." },
  { name: "Cake", emoji: "🍰", accent: "#b45679", background: ["#ffddea", "#f7b1c9"], tagline: "Layered and extra." },
  { name: "Cookie", emoji: "🍪", accent: "#8c562f", background: ["#f4dec1", "#daa56f"], tagline: "Reliable sugar engineering." },
  { name: "Pie", emoji: "🥧", accent: "#995125", background: ["#f7dfbf", "#eab176"], tagline: "Golden crust advantage." },
  { name: "Lobster", emoji: "🦞", accent: "#b7372a", background: ["#ffd0c9", "#ef8f81"], tagline: "Luxury with claws." },
  { name: "Spaghetti", emoji: "🍝", accent: "#b93d24", background: ["#ffd8c0", "#f6a56f"], tagline: "Sauce-forward comfort." },
  { name: "Falafel", emoji: "🧆", accent: "#6b6f24", background: ["#edf0b5", "#c7d36a"], tagline: "Crisp herbs and heat." },
  { name: "Pretzel", emoji: "🥨", accent: "#945621", background: ["#f8dec0", "#db9e62"], tagline: "Twisted carb confidence." }
];

let appState = loadState();
let currentPair = [];

const matchupEl = document.getElementById("matchup");
const leaderboardEl = document.getElementById("leaderboard");
const roundCountEl = document.getElementById("roundCount");
const resetButton = document.getElementById("resetButton");
const cardTemplate = document.getElementById("foodCardTemplate");

function createFoodImage(food) {
  const [start, end] = food.background;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" role="img" aria-label="${food.name}">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${start}" />
          <stop offset="100%" stop-color="${end}" />
        </linearGradient>
      </defs>
      <rect width="600" height="600" rx="72" fill="url(#bg)" />
      <circle cx="480" cy="118" r="78" fill="rgba(255,255,255,0.24)" />
      <circle cx="138" cy="478" r="94" fill="rgba(255,255,255,0.16)" />
      <text x="300" y="292" font-size="190" text-anchor="middle">${food.emoji}</text>
      <text x="300" y="440" font-size="52" text-anchor="middle" font-family="Verdana, sans-serif" font-weight="700" fill="${food.accent}">${food.name}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function createInitialState() {
  return {
    rounds: 0,
    foods: FOOD_SEEDS.map((food) => ({
      ...food,
      image: createFoodImage(food),
      rating: BASE_RATING,
      wins: 0,
      losses: 0
    }))
  };
}

function loadState() {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (!savedState) {
      return createInitialState();
    }

    const parsed = JSON.parse(savedState);
    if (!parsed || !Array.isArray(parsed.foods) || typeof parsed.rounds !== "number") {
      return createInitialState();
    }

    return {
      rounds: parsed.rounds,
      foods: parsed.foods.map((food, index) => {
        const fallback = FOOD_SEEDS[index] || FOOD_SEEDS[0];
        return {
          ...fallback,
          ...food,
          image: food.image || createFoodImage(fallback)
        };
      })
    };
  } catch (error) {
    console.error("Unable to load saved state.", error);
    return createInitialState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function chooseMatchup() {
  const totalFoods = appState.foods.length;
  let firstIndex = Math.floor(Math.random() * totalFoods);
  let secondIndex = Math.floor(Math.random() * totalFoods);

  while (secondIndex === firstIndex) {
    secondIndex = Math.floor(Math.random() * totalFoods);
  }

  currentPair = [appState.foods[firstIndex], appState.foods[secondIndex]];
}

function expectedScore(playerRating, opponentRating) {
  return 1 / (1 + 10 ** ((opponentRating - playerRating) / 400));
}

function applyVote(winnerName) {
  const [first, second] = currentPair;
  const winner = first.name === winnerName ? first : second;
  const loser = winner === first ? second : first;

  const winnerExpected = expectedScore(winner.rating, loser.rating);
  const loserExpected = expectedScore(loser.rating, winner.rating);

  winner.rating = Math.round(winner.rating + K_FACTOR * (1 - winnerExpected));
  loser.rating = Math.round(loser.rating + K_FACTOR * (0 - loserExpected));
  winner.wins += 1;
  loser.losses += 1;
  appState.rounds += 1;

  saveState();
  render();
}

function renderMatchup() {
  matchupEl.innerHTML = "";

  currentPair.forEach((food) => {
    const fragment = cardTemplate.content.cloneNode(true);
    const button = fragment.querySelector(".food-card");
    const img = fragment.querySelector(".food-image");
    const name = fragment.querySelector(".food-name");
    const tagline = fragment.querySelector(".food-tagline");

    img.src = food.image;
    img.alt = `${food.name} illustration`;
    name.textContent = food.name;
    tagline.textContent = food.tagline;
    button.addEventListener("click", () => applyVote(food.name));

    matchupEl.appendChild(fragment);
  });
}

function renderLeaderboard() {
  leaderboardEl.innerHTML = "";

  const sortedFoods = [...appState.foods].sort((a, b) => b.rating - a.rating);
  const rows = sortedFoods.map((food, index) => {
    const row = document.createElement("div");
    row.className = "leaderboard-row";
    row.innerHTML = `
      <div class="rank-pill">#${index + 1}</div>
      <div>
        <p class="leaderboard-name">${food.emoji} ${food.name}</p>
        <p class="leaderboard-meta">${food.wins}W / ${food.losses}L</p>
      </div>
      <div class="leaderboard-score">
        <strong>${food.rating}</strong>
        <span>Elo</span>
      </div>
    `;
    return row;
  });

  leaderboardEl.append(...rows);
  roundCountEl.textContent = `${appState.rounds} ${appState.rounds === 1 ? "vote" : "votes"}`;
}

function render() {
  chooseMatchup();
  renderMatchup();
  renderLeaderboard();
}

resetButton.addEventListener("click", () => {
  appState = createInitialState();
  saveState();
  render();
});

render();
