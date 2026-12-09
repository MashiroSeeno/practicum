const examples = {
  similar: {
    title: "Найти сторону через подобие",
    condition: "У подобных треугольников соответствующие стороны равны 6 и 12 см. Другая сторона меньшего треугольника равна 5 см. Найди соответствующую сторону большего треугольника.",
    solution: "Коэффициент подобия равен 12 ÷ 6 = 2. Искомая сторона равна 5 × 2 = 10 см.",
    variant(seed, difficulty) {
      const first = 7 + seed % 43;
      if (difficulty === "easy") {
        const side = first + 2;
        return {
          condition: `Сторона меньшего треугольника равна ${side} см. Коэффициент подобия от меньшего к большему равен 2. Найди соответствующую сторону большего треугольника.`,
          answer: `${side * 2} см`,
          solution: `Умножаем сторону меньшего треугольника на коэффициент подобия. Получаем ${side} × 2 = ${side * 2} см.`
        };
      }
      if (difficulty === "hard") {
        const side = 2 * first + 2;
        return {
          condition: `У подобных треугольников периметры относятся как 3 : 2, считая от большего к меньшему. Сторона большего треугольника равна ${side * 3 / 2} см. Найди соответствующую сторону меньшего треугольника.`,
          answer: `${side} см`,
          solution: `Отношение периметров равно отношению соответствующих сторон. Умножаем сторону большего треугольника на 2/3 и получаем ${side} см.`
        };
      }
      const second = first - 2;
      const scale = 2 + seed % 3;
      return {
        condition: `У подобных треугольников соответствующие стороны равны ${first} и ${first * scale} см. Другая сторона меньшего треугольника равна ${second} см. Найди соответствующую сторону большего треугольника.`,
        answer: `${second * scale} см`,
        solution: `Коэффициент подобия равен ${first * scale} ÷ ${first} = ${scale}. Искомая сторона равна ${second} × ${scale} = ${second * scale} см.`
      };
    }
  },
  angles: {
    title: "Найти третий угол",
    condition: "Два угла треугольника равны 45° и 60°. Найди третий угол.",
    solution: "Сумма внутренних углов треугольника равна 180°. Третий угол равен 180° − 45° − 60° = 75°.",
    variant(seed, difficulty) {
      if (difficulty === "easy") {
        const angle = 20 + seed % 43;
        return {
          condition: `Один острый угол прямоугольного треугольника равен ${angle}°. Найди второй острый угол.`,
          answer: `${90 - angle}°`,
          solution: `Прямой угол равен 90°, поэтому сумма двух острых углов равна 90°. Второй острый угол равен 90° − ${angle}° = ${90 - angle}°.`
        };
      }
      if (difficulty === "hard") {
        const angle = 15 + seed % 43;
        const third = 180 - 3 * angle;
        return {
          condition: `Один угол треугольника равен ${third}°. Два оставшихся угла относятся как 1 : 2. Найди меньший из этих двух углов.`,
          answer: `${angle}°`,
          solution: `На оставшиеся углы приходится 180° − ${third}° = ${3 * angle}°. Это три равные части, поэтому одна часть равна ${angle}°.`
        };
      }
      const first = 21 + seed % 43;
      const second = 54 + seed % 14;
      return {
        condition: `Два угла треугольника равны ${first}° и ${second}°. Найди третий угол.`,
        answer: `${180 - first - second}°`,
        solution: `Сумма углов равна 180°. Третий угол равен 180° − ${first}° − ${second}° = ${180 - first - second}°.`
      };
    }
  }
};

const ogeMathBank = {
  "1.1": ["Делимость на 9", n => {
    const prefix = 100 + n;
    const sum = Array.from(String(prefix), Number).reduce((a, b) => a + b, 0);
    const digit = (9 - sum % 9) % 9;
    return [`Какую наименьшую цифру нужно поставить вместо □ в числе ${prefix}□, чтобы число делилось на 9?`, digit,
      `Сумма известных цифр равна ${sum}. Прибавляем наименьшую цифру, дополняющую сумму до числа, кратного 9: ${digit}.`];
  }],
  "1.2": ["Процент от числа", n => {
    const price = 100 * (n + 4);
    return [`Товар стоил ${price} руб. Цена снизилась на 15%. Сколько рублей стоит товар после скидки?`, 85 * (n + 4),
      `После скидки остаётся 85% цены. Умножаем ${price} на 0,85 и получаем ${85 * (n + 4)} руб.`];
  }],
  "1.3": ["Сложение дробей разных знаков", n => [
    `Вычисли −${n + 1}/6 + ${n + 2}/3.`, `${n + 3}/6`,
    `Приводим к знаменателю 6. Числитель равен −${n + 1} + ${2 * (n + 2)} = ${n + 3}. Ответ можно сократить.`
  ]],
  "1.4": ["Сравнение с квадратным корнем", n => [
    `Между какими соседними целыми числами находится √${n * n + n}?`, `${n} и ${n + 1}`,
    `Квадрат числа ${n} равен ${n * n}, а квадрат числа ${n + 1} равен ${(n + 1) ** 2}. Подкоренное число между ними, поэтому и его корень находится между ${n} и ${n + 1}.`
  ]],
  "1.5": ["Округление до десятых", n => [
    `Округли число ${n},267 до десятых.`, `${n},3`,
    "Цифра сотых равна 6, поэтому увеличиваем цифру десятых с 2 до 3."
  ]],
  "2.1": ["Подстановка в выражение", n => [
    `Найди значение 2a − 3b при a = ${n} и b = −4.`, 2 * n + 12,
    `Подставляем числа: 2 × ${n} − 3 × (−4) = ${2 * n} + 12 = ${2 * n + 12}.`
  ]],
  "2.2": ["Свойства степеней", n => [
    `Представь в виде степени с основанием a выражение a^${n + 2} · a³ / a², где a ≠ 0.`, `a^${n + 3}`,
    `При умножении показатели складываем, при делении вычитаем: ${n + 2} + 3 − 2 = ${n + 3}.`
  ]],
  "2.3": ["Раскрытие скобок", n => [
    `Упрости (x + ${n})² − x².`, `${2 * n}x + ${n * n}`,
    `Раскрываем квадрат суммы: x² + ${2 * n}x + ${n * n}. После вычитания x² остаётся ${2 * n}x + ${n * n}.`
  ]],
  "2.4": ["Сокращение алгебраической дроби", n => [
    `Сократи (x² − ${n * n}) / (x − ${n}) и укажи ограничение на x.`, `x + ${n}, x ≠ ${n}`,
    `Числитель раскладывается как (x − ${n})(x + ${n}). Сокращаем общий множитель при x ≠ ${n}.`
  ]],
  "2.5": ["Корень из полного квадрата", n => [
    `Вычисли √${n * n} + √49.`, n + 7,
    `Арифметический квадратный корень неотрицателен. Получаем ${n} + 7 = ${n + 7}.`
  ]],
  "3.1": ["Квадратное уравнение", n => [
    `Реши уравнение x² − ${n + 2}x + ${2 * n} = 0.`, `2 и ${n}`,
    `Сумма 2 и ${n} равна ${n + 2}, произведение равно ${2 * n}. По теореме Виета это корни уравнения.`
  ]],
  "3.2": ["Линейное неравенство", n => [
    `Реши неравенство ${3 * n + 4} − 3x > 4.`, `x < ${n}`,
    `Вычитаем ${3 * n + 4}: −3x > −${3 * n}. При делении на −3 знак меняется, получаем x < ${n}.`
  ]],
  "3.3": ["Движение навстречу", n => [
    `Два велосипедиста едут навстречу друг другу со скоростями 12 и 15 км/ч. Между ними ${45 * n} м. Через сколько минут они встретятся?`, `${n / 10} мин`,
    `Скорость сближения равна 12 + 15 = 27 км/ч, или 450 м/мин. Время равно ${45 * n} ÷ 450 = ${n / 10} мин.`
  ]],
  "4.1": ["Член последовательности", n => [
    `Последовательность задана формулой aₖ = ${n}k − 2. Найди a₇.`, 7 * n - 2,
    `Подставляем k = 7: ${n} × 7 − 2 = ${7 * n - 2}.`
  ]],
  "4.2": ["Арифметическая прогрессия", n => [
    `Первый член арифметической прогрессии равен ${n}, разность равна 4. Найди десятый член.`, n + 36,
    `От первого члена до десятого девять шагов по 4. Получаем ${n} + 9 × 4 = ${n + 36}.`
  ]],
  "5.1": ["Нуль линейной функции", n => [
    `Найди нуль функции y = 3x − ${3 * n}.`, n,
    `Приравниваем y к нулю: 3x = ${3 * n}. Делим на 3 и получаем x = ${n}.`
  ]],
  "6.1": ["Расстояние на координатной прямой", n => [
    `Найди расстояние между точками с координатами −${n} и 7.`, n + 7,
    `Расстояние равно модулю разности координат: |7 − (−${n})| = ${n + 7}.`
  ]],
  "6.2": ["Середина отрезка", n => [
    `Даны A(2; ${n}) и B(8; ${n + 6}). Найди координаты середины AB.`, `(5; ${n + 3})`,
    `Усредняем координаты: (2 + 8) ÷ 2 = 5, (${n} + ${n + 6}) ÷ 2 = ${n + 3}.`
  ]],
  "7.1": ["Смежные углы", n => [
    `Один из смежных углов равен ${n + 25}°. Найди второй.`, `${155 - n}°`,
    `Сумма смежных углов равна 180°. Второй угол равен 180° − ${n + 25}° = ${155 - n}°.`
  ]],
  "7.3": ["Углы параллелограмма", n => [
    `Один угол параллелограмма равен ${n + 30}°. Найди соседний с ним угол.`, `${150 - n}°`,
    `Соседние углы параллелограмма в сумме дают 180°. Вычитаем ${n + 30}° и получаем ${150 - n}°.`
  ]],
  "7.4": ["Вписанный угол", n => [
    `Дуга окружности, на которую опирается вписанный угол, равна ${2 * (n + 16)}°. Найди угол.`, `${n + 16}°`,
    `Вписанный угол равен половине градусной меры дуги. Делим ${2 * (n + 16)}° на 2.`
  ]],
  "7.5": ["Площадь трапеции", n => [
    `Основания трапеции равны ${n} и ${n + 4} см, высота равна 6 см. Найди площадь.`, `${6 * (n + 2)} см²`,
    `Умножаем полусумму оснований на высоту: (${n} + ${n + 4}) ÷ 2 × 6 = ${6 * (n + 2)} см².`
  ]],
  "7.6": ["Длина вектора", n => [
    `Найди длину вектора с координатами (${3 * n}; ${4 * n}).`, 5 * n,
    `Берём корень из суммы квадратов координат: √((3 × ${n})² + (4 × ${n})²) = 5 × ${n} = ${5 * n}.`
  ]],
  "8.1": ["Среднее арифметическое", n => [
    `Найди среднее арифметическое чисел ${n}, ${n + 3}, ${n + 9}.`, n + 4,
    `Складываем три числа и делим сумму ${3 * n + 12} на 3. Получаем ${n + 4}.`
  ]],
  "8.2": ["Вероятность простого события", n => [
    `В коробке ${n} белых и 5 чёрных шаров. Наугад достают один. Какова вероятность достать чёрный шар?`, `5/${n + 5}`,
    `Равновозможных исходов ${n + 5}, благоприятных 5. Делим 5 на ${n + 5}.`
  ]],
  "8.3": ["Правило умножения", n => [
    `В кафе ${n} видов основных блюд и 4 вида напитков. Сколько разных пар «блюдо и напиток» можно составить?`, 4 * n,
    `К каждому блюду подходят все 4 напитка. Умножаем ${n} на 4 и получаем ${4 * n}.`
  ]],
  "8.4": ["Объединение множеств", n => [
    `В школе ${n + 6} учеников ходят на шахматы, ${n + 4} — на робототехнику. Оба кружка посещают 4 ученика. Сколько учеников посещают хотя бы один кружок?`, 2 * n + 6,
    `Складываем количества и вычитаем 4, поскольку этих ребят посчитали дважды: ${n + 6} + ${n + 4} − 4 = ${2 * n + 6}.`
  ]],
  "8.5": ["Рёбра дерева", n => [
    `Сколько рёбер у дерева с ${n + 2} вершинами?`, n + 1,
    `У дерева на одно ребро меньше, чем вершин. Вычитаем 1 из ${n + 2}.`
  ]]
};

for (const [code, [title, generate]] of Object.entries(ogeMathBank)) {
  examples["oge-ma-" + code] = {
    title,
    variant(seed, difficulty) {
      const start = { easy: 3, same: 12, hard: 58 }[difficulty];
      const [condition, answer, solution] = generate(start + seed % 43);
      return { condition, answer: String(answer), solution };
    }
  };
}


const byId = id => document.getElementById(id);
const program = byId("program");
const subject = byId("subject");
const grade = byId("grade");
const detail = byId("detail");
const tasks = [];
let homework = [];
let generation = 0;
let homeworkStudent = "";
let homeworkDate = "";
const collectionKey = "practicum-collection-v1";
let savedTasks = [];
try {
  const stored = JSON.parse(localStorage.getItem(collectionKey));
  if (Array.isArray(stored)) savedTasks = stored.filter(task => task && Object.hasOwn(examples, task.type)
    && ["condition", "answer", "solution", "topic"].every(key => typeof task[key] === "string")
    && ["easy", "same", "hard"].includes(task.difficulty));
} catch {
  // The collection can still be used during this session.
}

function element(tag, value, className) {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  return node;
}

function setOptions(select, values) {
  const previous = select.value;
  select.replaceChildren(...values.map(value => new Option(value, value)));
  if (values.includes(previous)) select.value = previous;
}

function updateFilters() {
  const school = program.value === "По классам";
  const catalog = school ? schoolCatalog : examCatalog[program.value];
  setOptions(subject, Object.keys(catalog));
  byId("grade-label").hidden = !school;
  if (school) setOptions(grade, Object.keys(catalog[subject.value]));
  renderTopics();
}

function showTopic(block, topic, record) {
  detail.replaceChildren(
    element("p", record ? block + " · Код " + record.code : block, "eyebrow"),
    element("h2", topic)
  );
  if (record?.description) detail.append(element("p", record.description));
  if (record?.level) detail.append(element("p", "Уровень школьной программы по кодификатору: " + record.level, "muted"));
  const bankType = "oge-ma-" + record?.code;
  const hasBank = program.value === "ОГЭ" && subject.value === "Математика" && Object.hasOwn(examples, bankType);
  const types = hasBank ? [bankType] : /^(Треугольник|Фигуры на плоскости)$/.test(topic)
    ? ["similar", "angles"]
    : /подобие/i.test(topic) ? ["similar"] : /углов треугольника/i.test(topic) ? ["angles"] : [];
  if (!types.length) {
    detail.append(element("p", "Для этой темы ещё предстоит добавить материалы.", "muted"));
    return;
  }
  if (!hasBank) detail.append(element("p", "У подобных треугольников отношения соответствующих сторон равны. Сумма внутренних углов любого треугольника равна 180°."));
  detail.append(element("h3", "Задачи с решениями"));
  const practice = types.flatMap(type => hasBank
    ? [0, 1, 2].map(seed => ({ ...examples[type].variant(seed, "same"), title: examples[type].title, type }))
    : [{ ...examples[type], type }]);
  for (const example of practice) {
    const { type } = example;
    const card = element("div", "", "example");
    const solution = element("details", "");
    solution.append(element("summary", "Показать решение"), element("p", example.solution));
    if (example.answer) solution.append(element("strong", "Ответ: " + example.answer));
    const add = element("button", "Добавить в занятие", "secondary");
    add.addEventListener("click", () => {
      addTask(example.condition, type);
      add.textContent = "Добавить ещё раз";
    });
    card.append(element("strong", example.title), element("p", example.condition), solution, add);
    detail.append(card);
  }
}

function renderTopics() {
  const school = program.value === "По классам";
  const blocks = school ? schoolCatalog[subject.value][grade.value] : examCatalog[program.value][subject.value];
  const query = byId("search").value.trim().toLowerCase();
  const host = byId("topics");
  const source = byId("exam-source");
  host.replaceChildren();
  source.hidden = school;
  if (!school) {
    const exam = program.value === "ОГЭ" ? "oge" : "ege";
    const link = element("a", "Документы ФИПИ");
    link.href = `https://fipi.ru/${exam}/demoversii-specifikacii-kodifikatory`;
    const count = Object.values(blocks).reduce((total, topics) => total + topics.length, 0);
    source.replaceChildren(element("span", `${program.value} 2027 · ${count} тем · `), link);
    if (subject.value.endsWith("база")) {
      source.append(element("span", " · Темы базовой программы и тела вращения из демоверсии."));
    }
  }
  detail.replaceChildren(element("h2", "Выбери тему"), element("p", "Описание и доступные задачи откроются здесь.", "muted"));
  const parents = new Map();
  for (const [block, topics] of Object.entries(blocks)) {
    const matches = topics.filter(topic => {
      const searchable = school ? topic : [topic.code, topic.label, topic.description].join(" ");
      return (block + " " + searchable).toLowerCase().includes(query);
    });
    if (!matches.length) continue;
    const [main, sub] = block.split(" / ");
    const group = element("details", "");
    group.open = Boolean(query) || /геометрия$/i.test(block);
    group.append(element("summary", sub || main));
    if (sub) {
      if (!parents.has(main)) {
        const parent = element("details", "");
        parent.open = Boolean(query);
        parent.append(element("summary", main));
        parents.set(main, parent);
        host.append(parent);
      }
      parents.get(main).append(group);
    } else {
      host.append(group);
    }
    for (const topic of matches) {
      const label = school ? topic : topic.label;
      const button = element("button", school ? label : `${topic.code} · ${label}`);
      button.addEventListener("click", () => showTopic(block, label, school ? undefined : topic));
      group.append(button);
    }
  }
  if (!host.children.length) host.append(element("p", "Темы не найдены.", "muted"));
}

function renderLesson() {
  byId("count").textContent = tasks.length;
  byId("generate").disabled = tasks.length === 0;
  byId("homework").hidden = true;
  byId("lesson-status").textContent = "";
  const list = byId("lesson-list");
  list.replaceChildren();
  if (!tasks.length) list.append(element("p", "Добавь задачу из справочника или вставь условие.", "muted"));
  tasks.forEach(({ condition, type }, index) => {
    const row = element("div", "", "lesson-row");
    const description = element("div", "");
    description.append(element("p", condition), element("small", type ? examples[type].title : "Тип для подбора не указан", "muted"));
    const remove = element("button", "Убрать");
    remove.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderLesson();
    });
    row.append(description, remove);
    list.append(row);
  });
}

function addTask(condition, type) {
  tasks.push({ condition, type });
  renderLesson();
}

function showTab(active) {
  for (const section of ["catalog", "lesson", "collection"]) {
    byId(section).hidden = active !== section;
    byId(section + "-tab").setAttribute("aria-pressed", active === section);
  }
  if (active === "collection") renderCollection();
}

byId("catalog-tab").addEventListener("click", () => showTab("catalog"));
byId("lesson-tab").addEventListener("click", () => showTab("lesson"));
byId("collection-tab").addEventListener("click", () => showTab("collection"));
program.addEventListener("change", updateFilters);
subject.addEventListener("change", updateFilters);
grade.addEventListener("change", renderTopics);
byId("search").addEventListener("input", renderTopics);

byId("add-custom").addEventListener("click", () => {
  const field = byId("custom");
  const condition = field.value.trim();
  if (!condition) {
    byId("lesson-status").textContent = "Вставь условие задачи.";
    field.focus();
    return;
  }
  addTask(condition, byId("task-type").value);
  field.value = "";
  byId("task-type").value = "";
  byId("lesson-status").textContent = "Задача добавлена.";
});

function variantFor(type, difficulty, used, review = false) {
  const example = examples[type];
  let variant = example.variant(++generation, difficulty);
  for (let attempt = 1; attempt < 602 && used.has(variant.condition); attempt++) {
    variant = example.variant(++generation, difficulty);
  }
  used.add(variant.condition);
  return { ...variant, topic: example.title, type, difficulty, review };
}

function saveCollection() {
  try {
    localStorage.setItem(collectionKey, JSON.stringify(savedTasks));
    return true;
  } catch {
    return false;
  }
}

function renderCollection() {
  const host = byId("saved-tasks");
  host.replaceChildren();
  if (!savedTasks.length) host.append(element("p", "Подборка пока пуста.", "muted"));
  for (const task of savedTasks) {
    const row = element("div", "", "example");
    const add = element("button", "Добавить в занятие", "secondary");
    add.addEventListener("click", () => {
      addTask(task.condition, task.type);
      showTab("lesson");
    });
    const remove = element("button", "Убрать из подборки");
    remove.addEventListener("click", () => {
      savedTasks = savedTasks.filter(saved => saved !== task);
      byId("collection-status").textContent = saveCollection()
        ? "Задача убрана." : "Задача убрана до закрытия страницы.";
      renderCollection();
    });
    const solution = element("details", "");
    solution.append(element("summary", "Ответ: " + task.answer), element("p", task.solution));
    row.append(element("strong", task.topic), element("p", task.condition), solution, add, remove);
    host.append(row);
  }
}

function renderHomework() {
  byId("copy-fallback").hidden = true;
  const conditions = byId("conditions");
  const solutions = byId("solutions");
  const openSolutions = Array.from(solutions.children, item => item.firstElementChild.open);
  conditions.replaceChildren();
  solutions.replaceChildren();
  homework.forEach((task, index) => {
    const item = element("li", "");
    if (task.review) item.append(element("span", "На повторение", "review-label"));
    item.append(element("div", task.condition));
    const actions = element("div", "", "task-actions");
    const replace = element("button", "Заменить", "secondary");
    replace.addEventListener("click", () => {
      const used = new Set([...homework, ...tasks].map(entry => entry.condition));
      homework[index] = variantFor(task.type, task.difficulty, used, task.review);
      renderHomework();
      conditions.children[index].querySelector("button").focus();
      byId("copy-status").textContent = `Задача ${index + 1} заменена.`;
    });
    const save = element("button", "В мою подборку");
    save.disabled = savedTasks.some(saved => saved.condition === task.condition);
    if (save.disabled) save.textContent = "В подборке";
    save.addEventListener("click", () => {
      savedTasks.push(task);
      save.disabled = true;
      save.textContent = "В подборке";
      byId("copy-status").textContent = saveCollection()
        ? "Задача сохранена." : "Браузер разрешил сохранить задачу только до закрытия страницы.";
    });
    actions.append(replace, save);
    item.append(actions);
    conditions.append(item);
    const keyItem = element("li", "");
    const explanation = element("details", "");
    explanation.open = Boolean(openSolutions[index]);
    explanation.append(element("summary", "Ответ: " + task.answer), element("p", task.solution));
    keyItem.append(explanation);
    solutions.append(keyItem);
  });
}

byId("generate").addEventListener("click", () => {
  const amount = byId("amount");
  if (amount.value && !amount.reportValidity()) return;
  const eligible = tasks.filter(task => task.type);
  const skipped = tasks.length - eligible.length;
  byId("lesson-status").textContent = skipped
    ? `Пропущено задач без выбранного типа: ${skipped}.`
    : "";
  byId("homework").hidden = !eligible.length;
  if (!eligible.length) return;
  const count = amount.value ? Number(amount.value) : Math.min(eligible.length, 30);
  const difficulty = byId("difficulty").value;
  const used = new Set(tasks.map(task => task.condition));
  homework = Array.from({ length: count }, (_, index) =>
    variantFor(eligible[index % eligible.length].type, difficulty, used));
  if (byId("review").checked) {
    const types = new Set(eligible.map(task => task.type));
    const saved = savedTasks.find(task => !types.has(task.type) && !used.has(task.condition));
    const reviewType = Object.keys(examples).find(type => !types.has(type)) || eligible[0].type;
    homework.push(saved ? { ...saved, review: true } : variantFor(reviewType, "same", used, true));
  }
  homeworkStudent = byId("student").value.trim();
  homeworkDate = new Intl.DateTimeFormat("ru-RU").format(new Date());
  byId("hw-title").textContent = homeworkStudent ? `Домашнее задание · ${homeworkStudent}` : "Домашнее задание";
  byId("key").open = false;
  byId("solutions").replaceChildren();
  renderHomework();
  byId("copy-status").textContent = "";
});

function homeworkCondition(task) {
  return task.review ? "На повторение. " + task.condition : task.condition;
}

byId("copy").addEventListener("click", async () => {
  const text = [byId("hw-title").textContent, ...homework.map((task, i) => `${i + 1}. ${homeworkCondition(task)}`)].join("\n");
  try {
    await navigator.clipboard.writeText(text);
    byId("copy-status").textContent = "Условия скопированы.";
  } catch {
    const fallback = byId("copy-fallback");
    fallback.value = text;
    fallback.hidden = false;
    fallback.focus();
    fallback.select();
    byId("copy-status").textContent = "Условия выделены. Нажми Ctrl+C, чтобы скопировать.";
  }
});


function downloadHomeworkWord(withSolutions) {
  if (!homework.length) return;
  const title = withSolutions ? "Ответы и решения" : "Домашнее задание";
  const blob = createHomeworkWord({
    title,
    student: homeworkStudent,
    date: homeworkDate,
    topics: [...new Set(homework.map(task => task.topic))],
    lines: homework.map(task => withSolutions ? `Ответ: ${task.answer}. ${task.solution}` : homeworkCondition(task))
  });
  const url = URL.createObjectURL(blob);
  const link = element("a", "");
  link.href = url;
  link.download = `${title} — ${homeworkDate}.docx`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

byId("word-homework").addEventListener("click", () => downloadHomeworkWord(false));
byId("word-solutions").addEventListener("click", () => downloadHomeworkWord(true));

const taskTypeSelect = byId("task-type");
for (const [code, [title]] of Object.entries(ogeMathBank)) {
  taskTypeSelect.append(new Option(`ОГЭ ${code} · ${title}`, "oge-ma-" + code));
}

program.value = "ОГЭ";
updateFilters();
showTopic("Геометрия", "Треугольник", examCatalog.ОГЭ.Математика["7 · Геометрия"].find(topic => topic.code === "7.2"));
renderLesson();

