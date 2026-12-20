
// ============================================
// НОВОГОДНЯЯ КНИГА: ЧТО ПОЧИТАТЬ?
// Логика теста и подбор литературной рекомендации
// ============================================

const books = {
  gogol: {
    title: "Ночь перед Рождеством",
    author: "Николай Гоголь",
    description:
      "В Диканьке наступает рождественская ночь, полная чудес, забавных происшествий и невероятных приключений. Кузнец Вакула готов на всё ради прекрасной Оксаны. Но для этого ему предстоит столкнуться с самим чёртом!",
    reason:
      "Тебе близки сказочная атмосфера, юмор, народные традиции и вера в настоящее чудо. Эта история подарит тебе праздничное настроение и перенесёт в волшебную зимнюю ночь.",
    cover: "https://covers.openlibrary.org/b/title/Night%20Before%20Christmas%20Gogol-L.jpg"
  },

  dostoevsky: {
    title: "Мальчик у Христа на ёлке",
    author: "Фёдор Достоевский",
    description:
      "Пронзительный рождественский рассказ о маленьком мальчике, который сталкивается с холодом, одиночеством и равнодушием большого города. История напоминает о сострадании, милосердии и ценности человеческой жизни.",
    reason:
      "Тебе важно, чтобы книга заставляла задуматься, трогала душу и напоминала о доброте. Это небольшое произведение оставляет глубокое впечатление.",
    cover: "https://covers.openlibrary.org/b/title/The%20Christmas%20Tree%20and%20the%20Wedding-L.jpg"
  },

  pushkin: {
    title: "Метель",
    author: "Александр Пушкин",
    description:
      "Молодая девушка решается на тайное венчание с любимым человеком, но неожиданная метель меняет всё. Случайности, тайны и удивительные совпадения приводят героев к неожиданной развязке.",
    reason:
      "Тебе нравятся романтика, загадки судьбы и неожиданные сюжетные повороты. Эта зимняя повесть подарит тебе атмосферу старинной России.",
    cover: "https://covers.openlibrary.org/b/title/The%20Tales%20of%20the%20Late%20Ivan%20Petrovich%20Belkin-L.jpg"
  },

  shmelev: {
    title: "Лето Господне",
    author: "Иван Шмелёв",
    description:
      "Тёплое и красочное повествование о детстве, семейной жизни и православных праздниках в старой Москве. В рождественских главах оживают традиции, домашний уют и ожидание большого торжества.",
    reason:
      "Ты ценишь семейные традиции, душевную атмосферу, уют и красоту старинного быта. Эта книга словно приглашает провести праздник в доме, наполненном теплом и воспоминаниями.",
    cover: "https://covers.openlibrary.org/b/title/The%20Summer%20of%20the%20Lord-L.jpg"
  },

  dickens: {
    title: "Рождественская песнь в прозе",
    author: "Чарльз Диккенс",
    description:
      "Скупой и угрюмый Эбенезер Скрудж не любит Рождество. Но однажды ночью к нему приходят три духа, которые показывают прошлое, настоящее и будущее. Эта встреча меняет его жизнь.",
    reason:
      "Тебе близки истории о внутреннем преображении, доброте и надежде. Эта классическая рождественская повесть напоминает, что никогда не поздно измениться к лучшему.",
    cover: "https://covers.openlibrary.org/b/title/A%20Christmas%20Carol-L.jpg"
  },

  hoffmann: {
    title: "Щелкунчик и Мышиный король",
    author: "Эрнст Теодор Амадей Гофман",
    description:
      "В рождественскую ночь девочка Мари получает необычную игрушку — Щелкунчика. Вскоре она оказывается в удивительном мире, где игрушки оживают, а фантазия становится реальностью.",
    reason:
      "Ты любишь волшебство, фантазию и удивительные приключения. Эта сказка поможет снова почувствовать то самое детское ожидание рождественского чуда.",
    cover: "https://covers.openlibrary.org/b/title/The%20Nutcracker%20and%20the%20Mouse%20King-L.jpg"
  },

  henry: {
    title: "Дары волхвов",
    author: "О. Генри",
    description:
      "Молодая супружеская пара хочет сделать друг другу особенные рождественские подарки, хотя денег у них совсем немного. Ради любви каждый готов пожертвовать самым дорогим.",
    reason:
      "Ты ценишь искренние чувства, любовь и душевную щедрость. Эта небольшая история напомнит, что настоящая ценность подарка заключается не в его цене, а в любви, с которой он сделан.",
    cover: "https://covers.openlibrary.org/b/title/The%20Gift%20of%20the%20Magi-L.jpg"
  },

  andersen: {
    title: "Девочка со спичками",
    author: "Ганс Христиан Андерсен",
    description:
      "В холодную новогоднюю ночь маленькая девочка пытается согреться, зажигая спички. В их коротком свете перед ней возникают прекрасные картины другого, полного тепла мира.",
    reason:
      "Ты не боишься глубоких и эмоциональных историй. Тебе важно, чтобы литература пробуждала сочувствие и напоминала о необходимости замечать тех, кому нужна помощь.",
    cover: "https://covers.openlibrary.org/b/title/The%20Little%20Match%20Girl-L.jpg"
  }
};


// ============================================
// ВОПРОСЫ И БАЛЛЫ
// Каждый ответ начисляет баллы двум книгам.
// ============================================

const questions = [

  {
    text: "Какое настроение тебе хочется найти в книге зимним вечером?",
    answers: [
      {
        text: "Уют, тепло и ощущение домашнего праздника.",
        points: { shmelev: 2, henry: 1 }
      },
      {
        text: "Волшебство, чудеса и немного сказки.",
        points: { hoffmann: 2, gogol: 1 }
      },
      {
        text: "Загадку, тайну и неожиданные события.",
        points: { pushkin: 2, hoffmann: 1 }
      },
      {
        text: "Глубокие чувства, любовь и душевные переживания.",
        points: { henry: 2, andersen: 1 }
      }
    ]
  },

  {
    text: "Где бы ты хотел оказаться на страницах книги?",
    answers: [
      {
        text: "В старинном русском городе, среди снега и праздничных огней.",
        points: { gogol: 2, shmelev: 1 }
      },
      {
        text: "В викторианском Лондоне с рождественскими улицами.",
        points: { dickens: 2, henry: 1 }
      },
      {
        text: "В сказочном мире, где возможно настоящее чудо.",
        points: { hoffmann: 2, andersen: 1 }
      },
      {
        text: "В уютном доме, где собирается большая семья.",
        points: { shmelev: 2, dickens: 1 }
      }
    ]
  },

  {
    text: "Какой сюжет тебе интереснее?",
    answers: [
      {
        text: "История о том, как человек меняется к лучшему.",
        points: { dickens: 2, dostoevsky: 1 }
      },
      {
        text: "Рождественское чудо, которое меняет судьбы.",
        points: { gogol: 2, hoffmann: 1 }
      },
      {
        text: "Необычная история с тайнами и неожиданными поворотами.",
        points: { pushkin: 2, hoffmann: 1 }
      },
      {
        text: "Трогательная история о любви и человеческих отношениях.",
        points: { henry: 2, andersen: 1 }
      }
    ]
  },

  {
    text: "Какой герой тебе ближе?",
    answers: [
      {
        text: "Добрый и отзывчивый человек, который верит в лучшее.",
        points: { dostoevsky: 2, dickens: 1 }
      },
      {
        text: "Мечтатель, верящий в чудеса.",
        points: { hoffmann: 2, gogol: 1 }
      },
      {
        text: "Человек с непростой судьбой, который ищет свой путь.",
        points: { pushkin: 2, andersen: 1 }
      },
      {
        text: "Тот, кто ценит близких и готов ради них на многое.",
        points: { henry: 2, shmelev: 1 }
      }
    ]
  },

  {
    text: "Какую атмосферу ты предпочитаешь?",
    answers: [
      {
        text: "Снежные улицы, свечи, чай и старинные дома.",
        points: { shmelev: 2, pushkin: 1 }
      },
      {
        text: "Рождественские колокола, огни и праздничная суета.",
        points: { dickens: 2, gogol: 1 }
      },
      {
        text: "Таинственные зимние ночи и сказочные события.",
        points: { hoffmann: 2, andersen: 1 }
      },
      {
        text: "Семейный вечер, подарки и душевные разговоры.",
        points: { henry: 2, dostoevsky: 1 }
      }
    ]
  },

  {
    text: "Что для тебя главное в хорошей книге?",
    answers: [
      {
        text: "Возможность задуматься о жизни и доброте.",
        points: { dostoevsky: 2, shmelev: 1 }
      },
      {
        text: "Вера в чудеса и надежда на лучшее.",
        points: { dickens: 2, gogol: 1 }
      },
      {
        text: "Захватывающий сюжет, который не отпускает до конца.",
        points: { pushkin: 2, hoffmann: 1 }
      },
      {
        text: "Эмоции, искренность и сильные переживания.",
        points: { andersen: 2, henry: 1 }
      }
    ]
  },

  {
    text: "Какую книгу ты бы выбрал для чтения перед Новым годом?",
    answers: [
      {
        text: "Классику с глубоким смыслом.",
        points: { dostoevsky: 2, shmelev: 1 }
      },
      {
        text: "Настоящую рождественскую сказку.",
        points: { hoffmann: 2, gogol: 1 }
      },
      {
        text: "Необычную историю с мистикой и тайнами.",
        points: { pushkin: 2, hoffmann: 1 }
      },
      {
        text: "Тёплую повесть о любви и семейных ценностях.",
        points: { henry: 2, dickens: 1 }
      }
    ]
  },

  {
    text: "Какое послевкусие должна оставить книга?",
    answers: [
      {
        text: "Желание стать добрее и внимательнее к людям.",
        points: { dostoevsky: 2, dickens: 1 }
      },
      {
        text: "Ощущение, что чудеса действительно случаются.",
        points: { gogol: 2, hoffmann: 1 }
      },
      {
        text: "Восхищение красивой историей и её загадками.",
        points: { pushkin: 2, hoffmann: 1 }
      },
      {
        text: "Тепло, светлую грусть и желание перечитать её снова.",
        points: { andersen: 2, henry: 1 }
      }
    ]
  }

];


// ============================================
// СОСТОЯНИЕ ТЕСТА
// ============================================

let currentQuestion = 0;
let selectedAnswer = null;
let scores = {};
let answersHistory = [];

const letters = ["А", "Б", "В", "Г"];

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const questionCounter = document.getElementById("questionCounter");
const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answers");
const progressFill = document.getElementById("progressFill");
const nextButton = document.getElementById("nextButton");


// ============================================
// ПЕРЕКЛЮЧЕНИЕ ЭКРАНОВ
// ============================================

function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach(item => {
    item.classList.remove("active");
  });

  screen.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// ============================================
// НАЧАЛО ТЕСТА
// ============================================

function startQuiz() {
  currentQuestion = 0;
  selectedAnswer = null;
  answersHistory = [];

  scores = {};

  Object.keys(books).forEach(id => {
    scores[id] = 0;
  });

  showScreen(quizScreen);
  renderQuestion();
}


// ============================================
// ОТОБРАЖЕНИЕ ВОПРОСА
// ============================================

function renderQuestion() {
  const question = questions[currentQuestion];

  selectedAnswer = null;

  questionCounter.textContent =
    `Вопрос ${currentQuestion + 1} из ${questions.length}`;

  questionText.textContent = question.text;

  progressFill.style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  answersContainer.innerHTML = "";

  question.answers.forEach((answer, index) => {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "answer-option";

    button.innerHTML = `
      <span class="answer-letter">${letters[index]}</span>
      <span>${answer.text}</span>
    `;

    button.addEventListener("click", () => {
      selectAnswer(index);
    });

    answersContainer.appendChild(button);

  });

  nextButton.disabled = true;

  if (currentQuestion === questions.length - 1) {
    nextButton.innerHTML = 'Узнать свою книгу <span>✦</span>';
  } else {
    nextButton.innerHTML = 'Далее <span>→</span>';
  }
}


// ============================================
// ВЫБОР ОТВЕТА
// ============================================

function selectAnswer(index) {
  selectedAnswer = index;

  const buttons = answersContainer.querySelectorAll(".answer-option");

  buttons.forEach((button, buttonIndex) => {
    button.classList.toggle(
      "selected",
      buttonIndex === index
    );
  });

  nextButton.disabled = false;
}


// ============================================
// СОХРАНЕНИЕ ОТВЕТА И ПЕРЕХОД
// ============================================

function nextQuestion() {
  if (selectedAnswer === null) {
    return;
  }

  const question = questions[currentQuestion];
  const answer = question.answers[selectedAnswer];

  answersHistory.push({
    question: currentQuestion,
    answer: selectedAnswer
  });

  // Начисляем баллы всем книгам, указанным в ответе.
  Object.entries(answer.points).forEach(([bookId, points]) => {
    scores[bookId] += points;
  });

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
}


// ============================================
// ОПРЕДЕЛЕНИЕ КНИГИ-ПОБЕДИТЕЛЯ
// ============================================

function getWinningBook() {

  const maxScore = Math.max(...Object.values(scores));

  const winners = Object.keys(scores).filter(bookId => {
    return scores[bookId] === maxScore;
  });

  // Если несколько книг набрали одинаковый результат,
  // случайным образом выбираем одну из них.
  const randomIndex = Math.floor(Math.random() * winners.length);

  return winners[randomIndex];
}


// ============================================
// ПОКАЗ РЕЗУЛЬТАТА
// ============================================

function showResult() {

  const winningBookId = getWinningBook();
  const book = books[winningBookId];

  document.getElementById("bookTitle").textContent = book.title;

  document.getElementById("bookAuthor").textContent = book.author;

  document.getElementById("bookDescription").textContent =
    book.description;

  document.getElementById("bookReason").textContent =
    book.reason;

  const cover = document.getElementById("bookCover");

  cover.src = book.cover;
  cover.alt = `Обложка книги «${book.title}»`;

  // Если внешний сервис не нашёл обложку,
  // показываем нейтральное изображение книги.
  cover.onerror = function() {
    this.onerror = null;
    this.src =
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&auto=format&fit=crop";
  };

  showScreen(resultScreen);
}


// ============================================
// ПЕРЕЗАПУСК
// ============================================

function restartQuiz() {
  startQuiz();
}


// ============================================
// СОЗДАНИЕ СНЕЖИНОК
// ============================================

function createSnow() {

  const snowLayer = document.getElementById("snowLayer");

  const snowflakeCount = 45;

  for (let i = 0; i < snowflakeCount; i++) {

    const snowflake = document.createElement("span");

    snowflake.className = "snowflake";
    snowflake.textContent = "❄";

    snowflake.style.left = `${Math.random() * 100}%`;

    snowflake.style.fontSize =
      `${8 + Math.random() * 12}px`;

    snowflake.style.opacity =
      `${0.3 + Math.random() * 0.6}`;

    snowflake.style.animationDuration =
      `${8 + Math.random() * 15}s`;

    snowflake.style.animationDelay =
      `${Math.random() * -20}s`;

    snowLayer.appendChild(snowflake);
  }
}
