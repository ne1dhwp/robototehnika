const accordionItems = [
  {
    title: "Паспорт сопровождения",
    text: "Адресат, цель, условия реализации и ожидаемый результат работы с учебно-методическим сопровождением."
  },
  {
    title: "Как работать с сопровождением",
    text: "Логика маршрута, последовательность выполнения заданий и условные обозначения для педагога и обучающихся."
  },
  {
    title: "Методический блок для педагога",
    text: "Обоснование, цель, возрастные особенности детей 8 лет и критерии развития конструкторских умений."
  },
  {
    title: "Методические ориентиры по станциям",
    text: "Какие умения развиваются, какие вопросы задает педагог и какой результат ожидается на каждой станции."
  },
  {
    title: "Рабочие материалы для обучающихся",
    text: "8 станций маршрута, задания для детей, поля для ответа, самопроверка и итоговая рефлексия."
  },
  {
    title: "Материалы педагогического наблюдения",
    text: "Карта наблюдения и лист фиксации результатов, которые помогают увидеть продвижение ребенка."
  }
];

const stations = [
  {
    title: "Механизмы транспорта",
    goal: "Установить закономерность и определить, какие изображения пропущены, а также объяснить правило расположения механизмов.",
    action: "Обучающийся рассматривает изображения механизмов, находит пропуски, выбирает ответы и объясняет правило.",
    skills: ["аналитические", "проверочные", "рефлексивные"],
    image: "assets/image12.png"
  },
  {
    title: "Детали и признаки",
    goal: "Научиться анализировать изображение модели, выделять существенные признаки и соотносить элементы конструкции.",
    action: "Обучающийся рассматривает модель, выделяет детали и признаки, сравнивает элементы конструкции.",
    skills: ["аналитические", "технологические"],
    image: "assets/image13.png"
  },
  {
    title: "Найди ошибку",
    goal: "Развивать умение проверять модель, обнаруживать несоответствие и предлагать способ исправления.",
    action: "Обучающийся сравнивает условие и результат, находит ошибку, предлагает вариант исправления.",
    skills: ["проверочные", "аналитические", "рефлексивные"],
    image: "assets/image14.png"
  },
  {
    title: "Паспорт механизма",
    goal: "Понять, из каких звеньев состоит механизм, и заполнить паспорт механизма.",
    action: "Обучающийся рассматривает модель, определяет звенья механизма, объясняет назначение элементов.",
    skills: ["аналитические", "технологические", "рефлексивные"],
    image: "assets/image15.png"
  },
  {
    title: "Передача движения",
    goal: "Определить, как движение передается от одной детали к другой, и объяснить работу конструкции.",
    action: "Обучающийся анализирует механизм, прослеживает передачу движения, объясняет работу модели.",
    skills: ["аналитические", "технологические"],
    image: "assets/image17.png"
  },
  {
    title: "Программа и модель",
    goal: "Соотнести программу с поведением модели и проверить, соответствует ли результат условию.",
    action: "Обучающийся сравнивает программу и работу модели, делает вывод о соответствии результата заданию.",
    skills: ["аналитические", "проверочные"],
    image: "assets/image18.png"
  },
  {
    title: "Олимпиадная задача",
    goal: "Применить знания о деталях, механизмах и модели при решении задания повышенной сложности.",
    action: "Обучающийся анализирует условие, выбирает способ решения, проверяет результат.",
    skills: ["аналитические", "проверочные", "рефлексивные"],
    image: "assets/image20.png"
  },
  {
    title: "Транспорт будущего",
    goal: "Подготовить описание модели, проверить связь мотора, механизма и программы, представить результат.",
    action: "Обучающийся описывает модель, проверяет работу программы, готовит краткое представление проекта.",
    skills: ["технологические", "проверочные", "рефлексивные"],
    image: "assets/image22.png"
  }
];

const accordion = document.querySelector("#accordion");
const stationSelector = document.querySelector("#stationSelector");
const stationCard = document.querySelector("#stationCard");
const modal = document.querySelector("#sheetModal");
const modalTitle = document.querySelector("#modalTitle");
const modalEyebrow = document.querySelector("#modalEyebrow");
const modalImage = document.querySelector("#modalImage");

function renderAccordion() {
  accordion.innerHTML = accordionItems.map((item, index) => `
    <article class="accordion-item ${index === 0 ? "open" : ""}">
      <button class="accordion-trigger" type="button" aria-expanded="${index === 0}" data-accordion="${index}">
        <span>${String(index + 1).padStart(2, "0")}</span>
        ${item.title}
      </button>
      <div class="accordion-panel">${item.text}</div>
    </article>
  `).join("");

  accordion.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-accordion]");
    if (!trigger) return;

    const item = trigger.closest(".accordion-item");
    const isOpen = item.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(isOpen));
  });
}

function renderStationButtons(activeIndex = 0) {
  stationSelector.innerHTML = stations.map((station, index) => `
    <button class="station-button ${index === activeIndex ? "active" : ""}" type="button" data-station="${index}" aria-pressed="${index === activeIndex}">
      <span>${index + 1}</span>
      <strong>${station.title}</strong>
    </button>
  `).join("");
}

function renderStation(index) {
  const station = stations[index];
  renderStationButtons(index);
  stationCard.innerHTML = `
    <div class="station-cover">
      <div>
        <div class="station-number">${index + 1}</div>
        <h3>Станция ${index + 1}. ${station.title}</h3>
        <p>${station.goal}</p>
      </div>
      <button class="station-thumb" type="button" data-sheet="${index}" aria-label="Открыть рабочий лист станции ${index + 1}">
        <img src="${station.image}" alt="Превью рабочего листа станции ${index + 1}" />
      </button>
    </div>
    <div class="station-body">
      <div class="station-info">
        <h4>Цель</h4>
        <p>${station.goal}</p>
      </div>
      <div class="station-info">
        <h4>Что делает обучающийся</h4>
        <p>${station.action}</p>
      </div>
      <div class="station-info">
        <h4>Какой результат</h4>
        <p>Ребенок выполняет практическое задание, проверяет решение и учится объяснять ход работы.</p>
      </div>
    </div>
    <div class="station-footer">
      <div class="tags">${station.skills.map(skill => `<span class="tag">${skill}</span>`).join("")}</div>
      <button class="sheet-button" type="button" data-sheet="${index}">Посмотреть рабочий лист</button>
    </div>
  `;
}

function openSheet(index) {
  const station = stations[index];
  modalTitle.textContent = `Станция ${index + 1}. ${station.title}`;
  modalEyebrow.textContent = "Рабочий лист";
  modalImage.src = station.image;
  modalImage.alt = `Рабочий лист станции ${index + 1}`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function openObservationMap() {
  modalTitle.textContent = "Карта педагогического наблюдения";
  modalEyebrow.textContent = "Материалы для педагога";
  modalImage.src = "assets/image24.png";
  modalImage.alt = "Карта педагогического наблюдения";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  modalImage.src = "";
  document.body.style.overflow = "";
}

renderAccordion();
renderStation(0);

stationSelector.addEventListener("click", (event) => {
  const button = event.target.closest("[data-station]");
  if (!button) return;
  renderStation(Number(button.dataset.station));
});

stationCard.addEventListener("click", (event) => {
  const button = event.target.closest("[data-sheet]");
  if (!button) return;
  openSheet(Number(button.dataset.sheet));
});

document.querySelectorAll("[data-open-station]").forEach((button) => {
  button.addEventListener("click", () => {
    openSheet(Number(button.dataset.openStation) - 1);
  });
});

document.querySelectorAll("[data-open-observation]").forEach((button) => {
  button.addEventListener("click", openObservationMap);
});

document.querySelectorAll("[data-close-modal]").forEach((control) => {
  control.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
