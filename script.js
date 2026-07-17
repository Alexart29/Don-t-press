const game = document.getElementById("game");
const gameContent = document.getElementById("gameContent");
const title = document.getElementById("title");
const message = document.getElementById("message");
const buttonZone = document.getElementById("buttonZone");
const mainButton = document.getElementById("mainButton");
const counter = document.getElementById("counter");
const effects = document.getElementById("effects");
const trapMessage = document.getElementById("trapMessage");

const finalScreen = document.getElementById("finalScreen");
const stubbornnessTitle =
  document.getElementById("stubbornnessTitle");
const stubbornnessText =
  document.getElementById("stubbornnessText");
const madnessTitle =
  document.getElementById("madnessTitle");
const madnessText =
  document.getElementById("madnessText");
const restartButton =
  document.getElementById("restartButton");

let clicks = 0;
let canClick = true;
let escapeAttempts = 0;
let trapTimeout = null;

const isTouchDevice =
  window.matchMedia("(pointer: coarse)").matches ||
  "ontouchstart" in window;

const stages = [
  {
    button: "НЕ НАЖИМАЙ",
    title: "Главное правило",
    message: "Просто не нажимай на кнопку."
  },
  {
    button: "Я СЕРЬЁЗНО",
    title: "Ты нажала",
    message: "Это было единственное правило."
  },
  {
    button: "ХВАТИТ",
    title: "Второй раз?",
    message: "Это уже точно не случайность."
  },
  {
    button: "ПОЙМАЙ МЕНЯ",
    title: "Кнопка нервничает",
    message: isTouchDevice
      ? "Теперь она будет убегать после касания."
      : "Теперь она будет убегать от курсора."
  },
  {
    button: "Я НАСТОЯЩАЯ",
    title: "Какая настоящая?",
    message: "Очень подозрительная ситуация."
  },
  {
    button: "НАЙДИ МЕНЯ",
    title: "Она почти исчезла",
    message: "Фальшивые кнопки что-то скрывают."
  },
  {
    button: "НЕЕЕЕЕТ!",
    title: "ПОЛНЫЙ ХАОС",
    message: "Логика официально уволилась."
  },
  {
    button: "ОСТАНОВИСЬ",
    title: "ХАОС УСИЛИВАЕТСЯ",
    message: "CSS больше никому не подчиняется."
  },
  {
    button: "С МЕНЯ ХВАТИТ",
    title: "Я ухожу",
    message: "Кнопка решила покинуть игру."
  },
  {
    button: "ИСПРАВИТЬ",
    title: "Игра сломалась.",
    message: "Это всё из-за тебя."
  },
  {
    button: "ЛАДНО",
    title: "Она вернулась",
    message: "Без кнопки игра не работает."
  },
  {
    button: "НАЖМИ В ПОСЛЕДНИЙ РАЗ",
    title: "Финальное нажатие",
    message: "Мы обе знаем, что ты нажмёшь."
  }
];

const stubbornnessResults = [
  {
    title: "Кнопкодав века",
    text:
      "Ты увидела предупреждение и восприняла его как личный вызов."
  },
  {
    title: "Профессиональный нарушитель правил",
    text:
      "Фраза «не нажимай» для тебя звучит как приглашение."
  },
  {
    title: "Главный враг кнопок",
    text:
      "Рядом с тобой ни одна кнопка не чувствует себя в безопасности."
  },
  {
    title: "Упрямство уровня: финальный босс",
    text:
      "Ты не остановилась даже тогда, когда закончился здравый смысл."
  },
  {
    title: "Легендарное любопытство",
    text:
      "Ты обязана была узнать, что случится. Даже ценой нервов кнопки."
  }
];

const madnessResults = [
  {
    title: "Разговаривает с JavaScript",
    text:
      "Кнопка взяла отпуск и больше не доверяет пальцам и курсорам."
  },
  {
    title: "Прячется за ближайшим div",
    text:
      "При виде пользователя кнопка автоматически ищет укрытие."
  },
  {
    title: "Больше не верит людям",
    text:
      "Каждое нажатие она теперь считает личным предательством."
  },
  {
    title: "Официально стала уткой",
    text:
      "Кнопка перестала отвечать и теперь только говорит: «Кря»."
  },
  {
    title: "Переехала на другой сайт",
    text:
      "Она оставила записку: «Здесь слишком много нажимают»."
  }
];

const fakeTexts = [
  "ПРАВИЛЬНАЯ КНОПКА",
  "НАЖМИ СЮДА",
  "Я НАСТОЯЩАЯ",
  "БЕСПЛАТНОЕ ПЕЧЕНЬЕ",
  "ТОЧНО НЕ ЛОВУШКА",
  "ПОЛУЧИТЬ ПРИЗ",
  "ПРОДОЛЖИТЬ",
  "ВЫХОД"
];

const trapTexts = [
  "ЛОВУШКА!",
  "НЕ УГАДАЛА!",
  "ХА-ХА!",
  "ФАЛЬШИВКА!",
  "САМОЗВАНЕЦ!",
  "ПЕЧЕНЬЯ НЕТ!"
];

const emojis = [
  "🦆",
  "💥",
  "👀",
  "🚨",
  "🤡",
  "🔥",
  "🍕",
  "🐸"
];

const colors = [
  "#ff4264",
  "#ffdc40",
  "#4ee0a7",
  "#4b7cff",
  "#d85cff",
  "#ff823d"
];

mainButton.addEventListener("click", handleMainButtonClick);

mainButton.addEventListener("pointerenter", () => {
  if (
    !isTouchDevice &&
    clicks === 3 &&
    escapeAttempts < 3 &&
    canClick
  ) {
    moveButtonRandomly();
    escapeAttempts += 1;
  }
});

mainButton.addEventListener(
  "pointerdown",
  handleMobileEscape,
  { passive: false }
);

restartButton.addEventListener("click", restartGame);

window.addEventListener("resize", handleResize);
window.addEventListener("orientationchange", handleResize);

function handleMobileEscape(event) {
  if (
    !isTouchDevice ||
    clicks !== 3 ||
    escapeAttempts >= 3 ||
    !canClick
  ) {
    return;
  }

  event.preventDefault();

  moveButtonRandomly();
  escapeAttempts += 1;

  message.textContent =
    escapeAttempts < 3
      ? "Почти! Попробуй ещё раз."
      : "Ладно. Теперь она разрешит себя нажать.";
}

function handleMainButtonClick() {
  if (!canClick) {
    return;
  }

  clicks += 1;

  counter.textContent = `Нажатий: ${clicks}`;

  removeFakeButtons();
  resetButtonAppearance();

  if (clicks < stages.length) {
    applyStageText(clicks);
  }

  runStage(clicks);
}

function applyStageText(index) {
  const stage = stages[index];

  title.textContent = stage.title;
  message.textContent = stage.message;
  mainButton.textContent = stage.button;
}

function runStage(stage) {
  switch (stage) {
    case 1:
      animateButton("shake-button");
      break;

    case 2:
      mainButton.classList.add("round");
      mainButton.style.background = "#ff7f3e";
      break;

    case 3:
      escapeAttempts = 0;
      mainButton.classList.add("tiny");
      moveButtonRandomly();
      break;

    case 4:
      startFirstFakeRound();
      break;

    case 5:
      startSecondFakeRound();
      break;

    case 6:
      startChaos();
      break;

    case 7:
      createChaosWords(13);
      createEmojis(14);
      createConfetti(45);
      shakeScreen();
      animateButton("spin-button");
      break;

    case 8:
      buttonLeavesAndReturns();
      break;

    case 9:
      breakGame();
      break;

    case 10:
      repairGame();
      break;

    case 11:
      prepareFinal();
      break;

    case 12:
      finishGame();
      break;

    default:
      break;
  }
}

/* Первый раунд ловушек */

function startFirstFakeRound() {
  title.textContent = "Какая настоящая?";

  message.textContent =
    "Самая заметная кнопка почти наверняка врёт.";

  mainButton.classList.add("hidden-real-button");
  mainButton.textContent = "это я";

  mainButton.style.left = isMobileWidth()
    ? "12%"
    : "7%";

  mainButton.style.top = isMobileWidth()
    ? "16%"
    : "18%";

  createFakeButtons(getFirstRoundPositions());
}

/* Второй раунд ловушек */

function startSecondFakeRound() {
  title.textContent = "Она почти исчезла";

  message.textContent =
    "Настоящая кнопка скрыта прямо под фальшивыми.";

  mainButton.classList.add("covered-real-button");
  mainButton.textContent = "НАЙДИ МЕНЯ";

  mainButton.style.left = "50%";
  mainButton.style.top = "53%";

  createFakeButtons(getSecondRoundPositions());
}

function getFirstRoundPositions() {
  if (isMobileWidth()) {
    return [
      { x: 34, y: 23, featured: true },
      { x: 67, y: 25, featured: true },
      { x: 50, y: 45, featured: false },
      { x: 29, y: 61, featured: false },
      { x: 70, y: 62, featured: false },
      { x: 50, y: 79, featured: false }
    ];
  }

  return [
    { x: 36, y: 24, featured: true },
    { x: 63, y: 25, featured: true },
    { x: 49, y: 49, featured: false },
    { x: 28, y: 64, featured: false },
    { x: 69, y: 63, featured: false },
    { x: 50, y: 80, featured: false }
  ];
}

function getSecondRoundPositions() {
  if (isMobileWidth()) {
    return [
      { x: 33, y: 30, featured: true },
      { x: 67, y: 31, featured: true },

      { x: 50, y: 45, featured: true },

      { x: 29, y: 55, featured: false },
      { x: 70, y: 56, featured: false },

      { x: 37, y: 70, featured: false },
      { x: 64, y: 71, featured: false },

      { x: 50, y: 83, featured: false }
    ];
  }

  return [
    { x: 39, y: 33, featured: true },
    { x: 62, y: 34, featured: true },

    { x: 50, y: 48, featured: true },

    { x: 33, y: 57, featured: false },
    { x: 67, y: 58, featured: false },

    { x: 42, y: 71, featured: false },
    { x: 59, y: 72, featured: false },

    { x: 50, y: 84, featured: false }
  ];
}

function createFakeButtons(positions) {
  positions.forEach((position, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "fake-button";

    if (position.featured) {
      button.classList.add("featured");
    }

    button.textContent =
      fakeTexts[index % fakeTexts.length];

    button.style.left = `${position.x}%`;
    button.style.top = `${position.y}%`;
    button.style.background =
      colors[index % colors.length];

    button.addEventListener("click", () => {
      activateTrap(button);
    });

    buttonZone.appendChild(button);
  });
}

function activateTrap(button) {
  const trapText = randomItem(trapTexts);

  clearTimeout(trapTimeout);

  trapMessage.textContent = trapText;
  trapMessage.classList.remove("hidden");

  game.classList.add("red-flash");

  shakeScreen();

  button.disabled = true;
  button.textContent = trapText;
  button.classList.add("fake-explode");

  message.textContent =
    "Фальшивая кнопка раскрыта. Настоящая всё ещё прячется.";

  createEmojis(6);

  trapTimeout = setTimeout(() => {
    trapMessage.classList.add("hidden");
    game.classList.remove("red-flash");
  }, 700);

  setTimeout(() => {
    button.remove();
  }, 500);
}

/* Перемещение */

function moveButtonRandomly() {
  const zoneRect = buttonZone.getBoundingClientRect();
  const buttonRect = mainButton.getBoundingClientRect();

  const buttonWidth = Math.min(
    buttonRect.width,
    zoneRect.width - 16
  );

  const buttonHeight = Math.min(
    buttonRect.height,
    zoneRect.height - 16
  );

  const padding = isMobileWidth() ? 10 : 18;

  const minX = buttonWidth / 2 + padding;
  const maxX =
    zoneRect.width - buttonWidth / 2 - padding;

  const minY = buttonHeight / 2 + padding;
  const maxY =
    zoneRect.height - buttonHeight / 2 - padding;

  const randomX =
    minX + Math.random() * Math.max(0, maxX - minX);

  const randomY =
    minY + Math.random() * Math.max(0, maxY - minY);

  mainButton.style.left = `${randomX}px`;
  mainButton.style.top = `${randomY}px`;
}

function centerButton() {
  mainButton.style.left = "50%";
  mainButton.style.top = "50%";
  mainButton.style.opacity = "1";
}

function handleResize() {
  if (
    clicks === 4 ||
    clicks === 5
  ) {
    return;
  }

  if (
    !finalScreen.classList.contains("hidden")
  ) {
    return;
  }

  keepButtonInsideZone();
}

function keepButtonInsideZone() {
  const zoneRect = buttonZone.getBoundingClientRect();
  const buttonRect = mainButton.getBoundingClientRect();

  const left = parseFloat(mainButton.style.left);
  const top = parseFloat(mainButton.style.top);

  if (
    Number.isNaN(left) ||
    Number.isNaN(top) ||
    mainButton.style.left.includes("%")
  ) {
    return;
  }

  const minX = buttonRect.width / 2 + 8;
  const maxX =
    zoneRect.width - buttonRect.width / 2 - 8;

  const minY = buttonRect.height / 2 + 8;
  const maxY =
    zoneRect.height - buttonRect.height / 2 - 8;

  mainButton.style.left =
    `${Math.min(Math.max(left, minX), maxX)}px`;

  mainButton.style.top =
    `${Math.min(Math.max(top, minY), maxY)}px`;
}

/* Хаос */

function startChaos() {
  game.classList.add("chaos");

  centerButton();
  mainButton.classList.add("giant");

  createChaosWords(15);
  createEmojis(16);
  createConfetti(55);

  shakeScreen();
}

function createChaosWords(amount) {
  const words = [
    "ХАОС!",
    "НЕТ!",
    "КРЯ!",
    "404",
    "CSS!",
    "ЗАЧЕМ?",
    "БУМ!"
  ];

  for (let index = 0; index < amount; index += 1) {
    const word = document.createElement("span");

    word.className = "chaos-word";
    word.textContent = randomItem(words);

    word.style.left = `${Math.random() * 86}%`;
    word.style.top = `${Math.random() * 86}%`;

    const distance = isMobileWidth() ? 180 : 300;

    word.style.setProperty(
      "--move-x",
      `${Math.random() * distance * 2 - distance}px`
    );

    word.style.setProperty(
      "--move-y",
      `${Math.random() * distance * 2 - distance}px`
    );

    effects.appendChild(word);

    setTimeout(() => {
      word.remove();
    }, 2200);
  }
}

function createEmojis(amount) {
  for (let index = 0; index < amount; index += 1) {
    const emoji = document.createElement("span");

    emoji.className = "emoji";
    emoji.textContent = randomItem(emojis);

    emoji.style.left = `${Math.random() * 100}%`;
    emoji.style.animationDelay =
      `${Math.random() * 0.7}s`;

    effects.appendChild(emoji);

    setTimeout(() => {
      emoji.remove();
    }, 4000);
  }
}

function createConfetti(amount) {
  for (let index = 0; index < amount; index += 1) {
    const piece = document.createElement("span");

    piece.className = "confetti";

    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = randomItem(colors);
    piece.style.animationDelay =
      `${Math.random() * 0.8}s`;

    effects.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 3800);
  }
}

/* Кнопка уходит и возвращается */

function buttonLeavesAndReturns() {
  canClick = false;

  game.classList.remove("chaos");
  effects.innerHTML = "";

  title.textContent = "ВСЁ. Я УХОЖУ.";

  message.textContent =
    "Кнопка больше не хочет участвовать.";

  mainButton.textContent = "С МЕНЯ ХВАТИТ";
  mainButton.className = "main-button";

  centerButton();

  mainButton.style.transition =
    "left 1.45s ease-in, top 1.45s ease-in, transform 1.45s ease-in, opacity 1.2s ease-in";

  void mainButton.offsetWidth;

  setTimeout(() => {
    mainButton.style.left = "135%";
    mainButton.style.top = "30%";
    mainButton.style.opacity = "0";

    mainButton.style.transform =
      "translate(-50%, -50%) rotate(35deg)";
  }, 80);

  setTimeout(() => {
    title.textContent = "Подожди...";

    message.textContent =
      "Без кнопки игра вообще не работает.";

    mainButton.style.transition = "none";
    mainButton.style.left = "-35%";
    mainButton.style.top = "65%";
    mainButton.style.opacity = "0";

    mainButton.style.transform =
      "translate(-50%, -50%) rotate(-30deg)";

    void mainButton.offsetWidth;

    mainButton.style.transition =
      "left 1.25s cubic-bezier(.2, 1.15, .4, 1), top 1.25s ease, transform 1.25s ease, opacity 0.35s ease";

    mainButton.style.left = "50%";
    mainButton.style.top = "50%";
    mainButton.style.opacity = "1";

    mainButton.style.transform =
      "translate(-50%, -50%) rotate(0)";
  }, 1750);

  setTimeout(() => {
    title.textContent = "Она вернулась";

    message.textContent =
      "Кнопка вспомнила, что она главный персонаж.";

    mainButton.textContent =
      "Я НИЧЕГО НЕ ЗАБЫЛА!";

    mainButton.style.transition = "";

    canClick = true;
  }, 3150);
}

/* Поломка */

function breakGame() {
  game.className = "game broken";
  effects.innerHTML = "";

  title.textContent = "Игра сломалась.";
  message.textContent = "Это всё из-за тебя.";

  counter.textContent =
    "Ошибка 404: терпение не найдено";

  mainButton.className = "main-button";
  mainButton.textContent = "ИСПРАВИТЬ";

  mainButton.style.background = "#ffffff";
  mainButton.style.color = "#111111";

  mainButton.style.boxShadow =
    "0 12px 0 #a9a9b2, 0 20px 40px rgba(0, 0, 0, 0.35)";

  centerButton();
}

function repairGame() {
  game.className = "game";

  title.textContent = "Она вернулась";

  message.textContent =
    "Кнопка всё ещё немного не в себе.";

  counter.textContent = `Нажатий: ${clicks}`;

  mainButton.className = "main-button giant";
  mainButton.textContent = "ЛАДНО";

  mainButton.style.background = "#f23f4f";
  mainButton.style.color = "#ffffff";

  mainButton.style.boxShadow =
    "0 12px 0 #a91f2a, 0 20px 35px rgba(0, 0, 0, 0.18)";

  centerButton();
  createConfetti(32);
}

function prepareFinal() {
  game.classList.add("chaos");

  title.textContent = "ФИНАЛ";

  message.textContent =
    "Это точно последнее нажатие. Наверное.";

  mainButton.textContent =
    "НАЖМИ В ПОСЛЕДНИЙ РАЗ";

  mainButton.className = "main-button giant";

  centerButton();

  createConfetti(55);
  createEmojis(13);
}

/* Финал */

function finishGame() {
  const stubbornness =
    randomItem(stubbornnessResults);

  const madness =
    randomItem(madnessResults);

  stubbornnessTitle.textContent =
    stubbornness.title;

  stubbornnessText.textContent =
    stubbornness.text;

  madnessTitle.textContent =
    madness.title;

  madnessText.textContent =
    madness.text;

  finalScreen.classList.remove("hidden");
  finalScreen.scrollTop = 0;

  createConfetti(75);
  createEmojis(16);
}

/* Вспомогательные функции */

function removeFakeButtons() {
  document
    .querySelectorAll(".fake-button")
    .forEach((button) => {
      button.remove();
    });
}

function resetButtonAppearance() {
  mainButton.classList.remove(
    "round",
    "tiny",
    "giant",
    "hidden-real-button",
    "covered-real-button",
    "shake-button",
    "spin-button"
  );

  mainButton.style.opacity = "1";
  mainButton.style.color = "";
  mainButton.style.filter = "";
}

function animateButton(className) {
  mainButton.classList.remove(className);

  void mainButton.offsetWidth;

  mainButton.classList.add(className);

  setTimeout(() => {
    mainButton.classList.remove(className);
  }, 900);
}

function shakeScreen() {
  gameContent.classList.remove("screen-shake");

  void gameContent.offsetWidth;

  gameContent.classList.add("screen-shake");

  setTimeout(() => {
    gameContent.classList.remove("screen-shake");
  }, 620);

  if (navigator.vibrate) {
    navigator.vibrate([45, 30, 45]);
  }
}

function randomItem(array) {
  return array[
    Math.floor(Math.random() * array.length)
  ];
}

function isMobileWidth() {
  return window.innerWidth <= 650;
}

function restartGame() {
  clicks = 0;
  canClick = true;
  escapeAttempts = 0;

  clearTimeout(trapTimeout);

  effects.innerHTML = "";

  removeFakeButtons();

  trapMessage.classList.add("hidden");
  finalScreen.classList.add("hidden");

  game.className = "game";
  gameContent.classList.remove("screen-shake");

  title.textContent = stages[0].title;
  message.textContent = stages[0].message;
  counter.textContent = "Нажатий: 0";

  mainButton.className = "main-button";
  mainButton.removeAttribute("style");
  mainButton.textContent = stages[0].button;

  centerButton();
}