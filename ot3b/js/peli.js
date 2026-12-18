// Muistipeli: etsi 8 paria kirja-aiheisista ikoneista.

// Ikonit ja niiden nimet ruudunlukijalle
const ICONS = [
  ["fa-book", "kirja"],
  ["fa-feather", "sulkakynä"],
  ["fa-glasses", "silmälasit"],
  ["fa-mug-hot", "kahvikuppi"],
  ["fa-moon", "kuu"],
  ["fa-dragon", "lohikäärme"],
  ["fa-crown", "kruunu"],
  ["fa-key", "avain"],
];

const board = document.getElementById("board");
const movesText = document.getElementById("moves");
const pairsText = document.getElementById("pairs");
const message = document.getElementById("message");
const restartButton = document.getElementById("restart");

let openCards = [];   // tällä hetkellä käännetyt, parittomat kortit (0–2 kpl)
let moves = 0;
let pairs = 0;
let locked = false;   // estää klikkailun, kun kaksi väärää korttia on näkyvissä

// Sekoittaa taulukon (Fisher–Yates)
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function newGame() {
  board.innerHTML = "";
  openCards = [];
  moves = 0;
  pairs = 0;
  locked = false;
  movesText.textContent = moves;
  pairsText.textContent = pairs;
  message.textContent = "";

  // Jokaisesta ikonista kaksi korttia, sitten sekoitus
  const deck = shuffle([...ICONS, ...ICONS]);

  deck.forEach(function ([icon, name], index) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.dataset.icon = icon;
    card.dataset.name = name;
    card.setAttribute("aria-label", "Kortti " + (index + 1) + ", piilossa");
    card.innerHTML = '<i class="fa-solid ' + icon + '" aria-hidden="true"></i>';
    card.addEventListener("click", function () {
      turnCard(card, index);
    });
    board.appendChild(card);
  });
}

function turnCard(card, index) {
  // Ei käännetä, jos lauta on lukittu tai kortti on jo auki
  if (locked || card.classList.contains("open") || card.classList.contains("matched")) {
    return;
  }

  card.classList.add("open");
  card.setAttribute("aria-label", "Kortti " + (index + 1) + ", " + card.dataset.name);
  openCards.push(card);

  if (openCards.length === 2) {
    moves++;
    movesText.textContent = moves;
    checkPair();
  }
}

function checkPair() {
  const [first, second] = openCards;

  if (first.dataset.icon === second.dataset.icon) {
    // Pari löytyi: kortit jäävät näkyviin
    first.classList.replace("open", "matched");
    second.classList.replace("open", "matched");
    pairs++;
    pairsText.textContent = pairs;
    openCards = [];

    if (pairs === ICONS.length) {
      message.textContent = "Hienoa! Löysit kaikki parit " + moves + " siirrolla.";
    }
  } else {
    // Ei paria: käännetään takaisin hetken päästä
    locked = true;
    setTimeout(function () {
      [first, second].forEach(function (card) {
        card.classList.remove("open");
        const number = Array.from(board.children).indexOf(card) + 1;
        card.setAttribute("aria-label", "Kortti " + number + ", piilossa");
      });
      openCards = [];
      locked = false;
    }, 900);
  }
}

restartButton.addEventListener("click", newGame);

newGame();
