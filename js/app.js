
const places = {
  home: {
    emoji: "🏡",
    title: "Катрушкин дом",
    category: "PERSONAL PROFILE",
    description: "Личное пространство главной героини этой вселенной.",
    content: `
      <div style="text-align:center;margin:15px 0 22px">
        <div style="display:inline-block;background:white;padding:9px 9px 24px;transform:rotate(-2deg);box-shadow:0 5px 18px #68404a25;max-width:290px;width:90%">
          <img src="assets/katya-main.jpg" alt="Катя" style="width:100%;height:330px;object-fit:cover;display:block">
          <div style="font-family:cursive;color:#76505a;margin-top:10px">the birthday girl ♡</div>
        </div>
      </div>
      <h3>Личное дело №25</h3>
      <p><b>Имя:</b> Катя</p>
      <p><b>Псевдонимы:</b> Катрушка, Ватрушка</p>
      <p><b>Возраст:</b> 25 лет</p>
      <p><b>Дата рождения:</b> 7 декабря</p>
      <div style="background:#fff5f1;padding:13px;border-radius:12px;margin:15px 0">
        <b>Характеристика персонажа</b>
        <p>Русые волосы, доброе сердце, громкий смех и подозрительно большое количество талантов.</p>
      </div>
      <div style="text-align:center;margin:20px 0">
        <div style="display:inline-block;background:white;padding:8px 8px 22px;transform:rotate(3deg);box-shadow:0 5px 15px #68404a20;max-width:210px;width:75%">
          <img src="assets/katya-second.jpg" alt="Катя, портрет" style="width:100%;height:230px;object-fit:cover;display:block">
          <div style="font-family:cursive;color:#76505a;margin-top:9px">a little more katya</div>
        </div>
      </div>
      <div class="tag-list">
        <span class="tag">главная героиня</span>
        <span class="tag">25 уровень</span>
        <span class="tag">любимица вселенной</span>
      </div>`
  },

  achievements: {
    emoji: "🏆",
    title: "Музей достижений",
    category: "HALL OF FAME",
    description: "Навыки, которые обычный человек обычно не помещает в одно резюме.",
    content: `
      <h3>Дерево навыков</h3>
      <ul>
        <li>Собрать шкаф — экспертный уровень</li>
        <li>Работать с глиной — мастер</li>
        <li>Придумывать дизайн ногтей — мастер</li>
        <li>Готовить вкусности — опасно для окружающих диет</li>
        <li>Разделать тушу — навык без объяснений</li>
        <li>Быть доброй — врождённая способность</li>
        <li>Быть громкой — максимальная прокачка</li>
      </ul>`
  },

  clay: {
    emoji: "🏺",
    title: "Глиняная мастерская",
    category: "CLAY STUDIO",
    description: "Место, где из обычного куска глины появляются маленькие произведения искусства.",
    content: `
      <h3>Архив работ</h3>
      <p>Здесь будет галерея настоящих фигурок Кати.</p>
      <p>Добавим фотографии изделий, названия и истории работ.</p>
      <p><i>Чужое творчество за Катрушкино выдавать не будем.</i></p>`
  },

  cinema: {
    emoji: "🎬",
    title: "Мультивселенная",
    category: "MULTIVERSE CINEMA",
    description: "Девять фандомов. Множество сюжетов. И ни одного шанса на спокойную жизнь.",
    content: `
      <h3>Фандомный архив</h3>
      <ul>
        <li><b>Гарри Поттер</b> — томарри</li>
        <li><b>Звёздные войны</b> — Оби-Ван / Энакин</li>
        <li><b>Система</b> — канон</li>
        <li><b>Спайдипул</b></li>
        <li><b>Ганнибал</b> — ганигремы</li>
        <li><b>Магистр</b> — канон</li>
        <li><b>Наруто</b> — сасунару</li>
        <li><b>Атака титанов</b> — Эрен / Армин; Леви / Эрвин</li>
        <li><b>Аватар: Легенда об Аанге</b></li>
      </ul>`
  },

  pets: {
    emoji: "🐾",
    title: "Звериное ведомство",
    category: "PET DEPARTMENT",
    description: "Два сотрудника. Ноль дисциплины. Полная власть над домом.",
    content: `
      <h3>Действующие сотрудники</h3>
      <p><b>Юстик</b> — кот.</p>
      <p><b>Полкаша</b> — собака.</p>
      <p>Фотографии и личные досье появятся здесь.</p>`
  },

  memories: {
    emoji: "📸",
    title: "Улица воспоминаний",
    category: "FRIENDSHIP ARCHIVE",
    description: "Архив дружбы, которая длится уже около десяти лет.",
    content: `
      <h3>История продолжается</h3>
      <p>Здесь будет хронология дружбы: фотографии, памятные события, смешные истории и внутренние шутки.</p>`
  },

  secret: {
    emoji: "🎀",
    title: "Комната сюрпризов",
    category: "SECRET ROOM",
    description: "Ты сюда попала не случайно.",
    content: `
      <h3>Секретный архив</h3>
      <p>Здесь будут пасхалки, мини-игры и секретные сообщения.</p>
      <p>Некоторые вещи открываются только после исследования других локаций.</p>`
  },

  post: {
    emoji: "💌",
    title: "Почтовое отделение",
    category: "POST OFFICE",
    description: "Здесь хранится письмо, которое предназначено только одному человеку.",
    content: `
      <h3>Личное отправление</h3>
      <p>Письмо пока запечатано.</p>
      <p>Оно будет открыто в финальной версии подарка.</p>`
  },

  nails: {
    emoji: "💅",
    title: "Лаборатория ногтей",
    category: "NAIL LAB",
    description: "Территория красивых идей и точных движений.",
    content: `
      <h3>Каталог дизайнов</h3>
      <p>Здесь появятся фотографии маникюра Кати, названия дизайнов и коллекции вдохновения.</p>`
  },

  kitchen: {
    emoji: "🍰",
    title: "Кухня Ватрушки",
    category: "KITCHEN",
    description: "Вход разрешён. Выход — только после дегустации.",
    content: `
      <h3>Кулинарный архив</h3>
      <p>Здесь будут фотографии блюд, рецепты и фирменные эксперименты.</p>`
  },

  ideas: {
    emoji: "📒",
    title: "Блокнот идей",
    category: "IDEA CORNER",
    description: "Место для внезапных мыслей, планов и идей.",
    content: `
      <h3>Новая заметка</h3>
      <textarea id="idea-input" placeholder="Запиши свою идею..." rows="3" style="width:100%;padding:10px;border:1px solid #e7c9c1;border-radius:10px;background:#fff8ef;color:#4e3039;font:inherit"></textarea>
      <button id="save-idea" style="margin-top:10px;padding:10px 15px;border:0;border-radius:20px;background:#e85b83;color:white;font-weight:bold">Сохранить заметку</button>
      <div id="idea-list" style="margin-top:15px"></div>
      <div class="tag-list">
        <span class="tag">Clay Ideas</span>
        <span class="tag">Nail Inspo</span>
        <span class="tag">Recipes</span>
        <span class="tag">Random Thoughts</span>
      </div>`
  },

  factory: {
    emoji: "🧵",
    title: "Фабрика идей",
    category: "IDEA FACTORY",
    description: "Идеи здесь проходят полный производственный цикл.",
    content: `
      <h3>Статусы проектов</h3>
      <ul>
        <li>💭 Задумка</li>
        <li>🛠 В процессе</li>
        <li>✨ Готово</li>
        <li>💀 Это было ошибкой, но опыт получен</li>
      </ul>`
  }
};

const backdrop = document.getElementById("modal-backdrop");
const closeButton = document.getElementById("modal-close");
const homeLink = document.getElementById("home-link");
const toast = document.getElementById("toast");

let visited = JSON.parse(localStorage.getItem("katrushkaVisited") || "[]");

function updateCounter() {
  document.getElementById("visited-count").textContent = visited.length;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2300);
}

function openLocation(id) {
  const place = places[id];
  if (!place) return;

  document.getElementById("modal-emoji").textContent = place.emoji;
  document.getElementById("modal-category").textContent = place.category;
  document.getElementById("modal-title").textContent = place.title;
  document.getElementById("modal-description").textContent = place.description;
  document.getElementById("modal-content").innerHTML = place.content;

  const number = Object.keys(places).indexOf(id) + 1;
  document.getElementById("modal-number").textContent =
    String(number).padStart(2, "0") + " / 12";

  document.getElementById("modal-eyebrow").textContent = place.category;

  backdrop.hidden = false;
  document.body.style.overflow = "hidden";

  if (!visited.includes(id)) {
    visited.push(id);
    localStorage.setItem("katrushkaVisited", JSON.stringify(visited));
    updateCounter();
  }

  if (id === "ideas") setupIdeas();
}

function closeModal() {
  backdrop.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".location").forEach(button => {
  button.addEventListener("click", () => {
    openLocation(button.dataset.location);
  });
});

closeButton.addEventListener("click", closeModal);

backdrop.addEventListener("click", event => {
  if (event.target === backdrop) closeModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

homeLink.addEventListener("click", event => {
  event.preventDefault();
  closeModal();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function setupIdeas() {
  const input = document.getElementById("idea-input");
  const saveButton = document.getElementById("save-idea");
  const list = document.getElementById("idea-list");

  function renderIdeas() {
    const ideas = JSON.parse(localStorage.getItem("katrushkaIdeas") || "[]");

    list.innerHTML = ideas.map((idea, index) => `
      <div style="background:#fff8ef;padding:10px;margin:8px 0;border-radius:10px;border:1px solid #edcbd0">
        <span>${escapeHTML(idea)}</span>
        <button data-delete="${index}" style="float:right;border:0;background:none;color:#a44d6b">✕</button>
      </div>
    `).join("");

    list.querySelectorAll("[data-delete]").forEach(button => {
      button.addEventListener("click", () => {
        const ideas = JSON.parse(localStorage.getItem("katrushkaIdeas") || "[]");
        ideas.splice(Number(button.dataset.delete), 1);
        localStorage.setItem("katrushkaIdeas", JSON.stringify(ideas));
        renderIdeas();
      });
    });
  }

  saveButton.addEventListener("click", () => {
    const value = input.value.trim();

    if (!value) {
      showToast("Сначала напиши идею ♡");
      return;
    }

    const ideas = JSON.parse(localStorage.getItem("katrushkaIdeas") || "[]");
    ideas.unshift(value);
    localStorage.setItem("katrushkaIdeas", JSON.stringify(ideas));
    input.value = "";
    renderIdeas();
    showToast("Идея сохранена ✿");
  });

  renderIdeas();
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

let pieClicks = 0;

function secretPie() {
  pieClicks++;

  if (pieClicks >= 5) {
    showToast("ты нашла секретную ватрушку! 🥧");
    pieClicks = 0;
  }
}

document.getElementById("surprise-button").addEventListener("click", secretPie);
document.getElementById("footer-pie").addEventListener("click", secretPie);

updateCounter();
