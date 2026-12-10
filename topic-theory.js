const meltingTable = {
  caption: "Справочные значения при нормальном атмосферном давлении",
  headings: ["Вещество", "Температура плавления, °C", "λ, кДж/кг"],
  rows: [
    ["Лёд", "0", "340"], ["Олово", "232", "59"], ["Свинец", "327", "25"],
    ["Алюминий", "660", "390"], ["Серебро", "962", "87"],
    ["Медь", "1085", "210"], ["Железо", "1539", "270"]
  ]
};

const vaporTable = {
  caption: "Справочные значения при температуре кипения и нормальном атмосферном давлении",
  headings: ["Жидкость", "Температура кипения, °C", "L, кДж/кг"],
  rows: [["Вода", "100", "2300"], ["Этиловый спирт", "78", "900"], ["Диэтиловый эфир", "35", "400"]]
};

const physicsReference = "https://ru.djvu.online/file/WiZjUG5Dt9LMI";
const geometryReference = "https://www.gymnasia.com.ua/Files/8_klass/Gymnasia_Merzlyak_Geometry-8_rus.pdf#page=122";

const geometryLessons = [
  {
    title: "Определение и коэффициент подобия",
    text: "Представь одну и ту же фигуру в двух размерах. При увеличении углы сохраняются, а все стороны меняются в одно и то же число раз. Такие треугольники называют подобными. Запись △ABC ∼ △A₁B₁C₁ задаёт порядок соответствия: A ↔ A₁, B ↔ B₁, C ↔ C₁.",
    words: "Коэффициент подобия первого треугольника ко второму — отношение стороны первого к соответствующей стороне второго. В обратном направлении коэффициент равен 1/k.",
    formula: "k = AB/A₁B₁ = BC/B₁C₁ = AC/A₁C₁",
    diagram: "matching",
    caption: "Стороны одного цвета соответствуют друг другу. Если AB = 6 см и A₁B₁ = 9 см, то k = 2/3. При BC = 8 см получаем B₁C₁ = 12 см."
  },
  {
    title: "Теорема Фалеса",
    text: "Представь две дорожки, которые расходятся из точки O. На верхней поставь метки через одинаковые промежутки. Соедини каждую метку с нижней дорожкой так, чтобы все соединяющие линии шли параллельно. На нижней дорожке промежутки тоже будут одинаковыми между собой.",
    words: "А если промежутки разные? Когда верхний промежуток относится к соседнему как 2 к 3, на нижней дорожке соответствующие промежутки тоже относятся как 2 к 3.",
    formula: "A₁A₂/A₂A₃ = B₁B₂/B₂B₃",
    diagram: "thales",
    caption: "Зелёные промежутки соответствуют друг другу, оранжевые — друг другу. Здесь показан общий случай, когда соседние промежутки имеют разную длину."
  },
  {
    title: "Первый признак · по двум углам",
    text: "Сравни углы с дугами одного цвета. Если совпали зелёные углы и совпали оранжевые, треугольники подобны, даже если один заметно больше другого.",
    proof: "Сумма углов треугольника равна 180°. Поэтому совпадает и третий угол. Если уменьшить или увеличить один треугольник до длины соответствующей стороны другого, получатся равные треугольники по стороне и двум прилежащим к ней углам.",
    formula: "∠A = ∠A₁ и ∠C = ∠C₁ ⇒ △ABC ∼ △A₁B₁C₁",
    diagram: "angles",
    caption: "Зелёные дуги отмечают углы при A и A₁, оранжевые — при C и C₁. Пропорциональность сторон следует из подобия."
  },
  {
    title: "Второй признак · по двум сторонам и углу между ними",
    text: "Сравни зелёные стороны, затем синие. Если эти две пары отличаются в одно и то же число раз, проверь угол между ними. Если и он совпадает, треугольники подобны.",
    proof: "Измени масштаб первого треугольника так, чтобы зелёная сторона стала равна зелёной стороне второго. Синяя сторона тоже совпадёт по длине. Угол между сторонами при изменении масштаба сохраняется. Полученные треугольники равны по двум сторонам и углу между ними.",
    formula: "AB/A₁B₁ = AC/A₁C₁ и ∠A = ∠A₁ ⇒ △ABC ∼ △A₁B₁C₁",
    diagram: "included",
    caption: "Зелёная и синяя стороны образуют угол при A. Сравнивают именно этот угол с углом при A₁."
  },
  {
    title: "Третий признак · по трём сторонам",
    text: "Сопоставь стороны одного цвета. Если каждая сторона одного треугольника увеличилась или уменьшилась в одно и то же число раз, треугольники подобны.",
    proof: "Увеличь или уменьши первый треугольник так, чтобы его зелёная сторона сравнялась по длине со второй зелёной. Тогда из общего отношения следуют равенства и для других двух пар. Треугольники после изменения масштаба равны по трём сторонам.",
    formula: "AB/A₁B₁ = BC/B₁C₁ = AC/A₁C₁ ⇒ △ABC ∼ △A₁B₁C₁",
    diagram: "matching",
    caption: "Сравниваем три пары сторон одного цвета. Например, у треугольников со сторонами 3, 4, 5 и 6, 8, 10 все три отношения равны 1/2."
  },
  {
    title: "Биссектриса внутри треугольника",
    text: "Если AD — внутренняя биссектриса угла A, точка D делит сторону BC в отношении прилежащих сторон AB и AC.",
    formula: "BD/DC = AB/AC",
    diagram: "bisector",
    caption: "Отрезку BD соответствует сторона AB, а отрезку DC — сторона AC. При AB : AC = 2 : 3 и BC = 15 см получаем BD = 6 см и DC = 9 см."
  },
  {
    title: "Биссектрисы в подобных треугольниках",
    text: "Отношение длин соответствующих биссектрис равно коэффициенту подобия. Это верно также для соответствующих высот и медиан. Отношение площадей равно квадрату коэффициента подобия.",
    formula: "AD/A₁D₁ = k,   S(ABC)/S(A₁B₁C₁) = k²",
    diagram: "twoBisectors",
    caption: "Пунктиром показаны биссектрисы из соответствующих вершин A и A₁."
  }
];

const vaporCalculation = {
  title: "Сколько теплоты нужно для парообразования",
  words: "Количество теплоты равно удельной теплоте парообразования, умноженной на массу жидкости.",
  formula: "Q = L · m",
  symbols: "Q — количество теплоты в джоулях, L — удельная теплота парообразования в Дж/кг, m — масса в килограммах."
};

const evaporation = {
  title: "Испарение",
  text: "Испарение — переход молекул из жидкости в пар с её поверхности. Оно идёт при любой температуре. Быстрее испаряются более тёплые жидкости и жидкости с большей открытой поверхностью. Поток воздуха уносит пар и уменьшает число молекул, возвращающихся в жидкость.",
  extra: "Поверхность покидают преимущественно быстрые молекулы. Если теплота извне не поступает, жидкость охлаждается, например когда высыхает капля на коже."
};

const condensation = {
  title: "Конденсация",
  text: "Конденсация — переход вещества из пара в жидкость. Например, водяной пар из воздуха образует капли на холодном стекле. При переходе пара в жидкость энергия передаётся окружающим телам.",
  words: "Количество выделившейся теплоты равно удельной теплоте парообразования, умноженной на массу сконденсировавшегося пара. Используют значение L для тех же условий.",
  formula: "Q(выдел.) = L · m",
  extra: "Если сконденсировалось 0,10 кг водяного пара при 100 °C, выделилось 2,3 · 10⁶ · 0,10 = 2,3 · 10⁵ Дж, или 230 кДж. Охлаждение получившейся воды учитывают отдельно."
};

const detailedSchoolTheory = {
  Физика: {
    "Плавление": {
      source: [physicsReference, "А. В. Пёрышкин · физика, 8 класс · плавление и отвердевание"],
      sections: [
        {title:"Что такое плавление",text:"Плавление — переход вещества из твёрдого состояния в жидкое. Температура плавления чистого кристаллического вещества при данном давлении постоянна, пока одновременно есть твёрдая и жидкая фазы. Подводимая энергия расходуется на изменение внутренней структуры вещества.",diagram:"melting",caption:"Горизонтальный участок соответствует плавлению. До него нагревается твёрдое вещество, после — жидкость."},
        {title:"Удельная теплота плавления",text:"Удельная теплота плавления λ показывает, сколько энергии нужно передать одному килограмму вещества, уже нагретому до температуры плавления, чтобы полностью его расплавить. Единица измерения — Дж/кг.",table:meltingTable},
        {title:"Как вычислить количество теплоты",words:"Количество теплоты равно удельной теплоте плавления, умноженной на массу вещества.",formula:"Q = λ · m",symbols:"Q — количество теплоты в джоулях, λ — удельная теплота плавления в Дж/кг, m — масса в килограммах.",extra:"Чтобы расплавить 0,20 кг льда при 0 °C, нужно 340 000 · 0,20 = 68 000 Дж, или 68 кДж. Если лёд холоднее 0 °C, сначала отдельно вычисляют энергию на нагревание по Q = cmΔT."},
        {title:"Обратный процесс",text:"При кристаллизации жидкость превращается в твёрдое тело и отдаёт теплоту. При тех же условиях количество выделенной теплоты по модулю равно λm."}
      ]
    },
    "Испарение": {
      source:[physicsReference,"А. В. Пёрышкин · физика, 8 класс · испарение и парообразование"],
      sections:[evaporation, {title:"Удельная теплота парообразования",text:"Удельная теплота парообразования L показывает, сколько теплоты требуется, чтобы превратить один килограмм жидкости в пар без изменения температуры. В таблице приведены значения при температуре кипения.",table:vaporTable}, vaporCalculation]
    },
    "Конденсация": {
      source:[physicsReference,"А. В. Пёрышкин · физика, 8 класс · парообразование и конденсация"],
      sections:[
        condensation,
        {title:"Как выбрать значение L",text:"Для конденсации берут ту же удельную теплоту, что и для обратного процесса при той же температуре. Например, при 100 °C на образование 1 кг водяного пара нужно 2300 кДж, а при конденсации 1 кг такого пара выделяется 2300 кДж.",table:vaporTable}
      ]
    },
    "Кипение": {
      source:[physicsReference,"А. В. Пёрышкин · физика, 8 класс · кипение"],
      sections:[
        {title:"Когда жидкость кипит",text:"При кипении пар образуется и на поверхности, и внутри жидкости. Пузырьки пара устойчиво растут, когда давление насыщенного пара достигает внешнего давления. При меньшем внешнем давлении температура кипения ниже."},
        {title:"Температура и удельная теплота",text:"При постоянном давлении температура чистой кипящей жидкости остаётся постоянной. Подводимая теплота идёт на образование пара. Удельная теплота парообразования L — энергия на превращение 1 кг жидкости в пар без изменения температуры.",table:vaporTable},
        {...vaporCalculation,extra:"Например, для превращения 0,5 кг воды при 100 °C в пар нужно 2,3 · 10⁶ · 0,5 = 1,15 · 10⁶ Дж. Если вода сначала холоднее, добавляют теплоту её нагревания."}
      ]
    }
  },
  Математика: {
    "Многоугольники": {
      source: [geometryReference.split("#")[0], "А. Г. Мерзляк, В. Б. Полонский, М. С. Якир · геометрия, 8 класс · многоугольники"],
      sections: [
        {title:"Стороны, вершины и диагонали",diagram:"polygon",caption:"A, B, C, D и E — вершины. Зелёная граница состоит из пяти сторон. Синие отрезки AC и AD — диагонали.",
          text:"Представь замкнутый забор из прямых секций. Каждая секция — сторона, а место стыка двух сторон — вершина. Многоугольник состоит из такой границы и области внутри неё. Диагональ соединяет две вершины, которые не соседствуют."},
        {title:"Сумма углов выпуклого многоугольника",diagram:"polygon",caption:"Две синие диагонали из A делят пятиугольник на три треугольника.",
          text:"Проведи из одной вершины все диагонали. У выпуклого многоугольника они идут внутри фигуры и разбивают её на треугольники. Число треугольников на два меньше числа сторон, а каждый даёт 180°.",
          formula:"S углов = (n − 2) · 180°",symbols:"n — число сторон. Например, у пятиугольника (5 − 2) · 180° = 540°.",
          proof:"На рисунке из вершины A получились △ABC, △ACD и △ADE. Их углы складываются в углы исходного пятиугольника. В общем случае вдоль границы от B до последней вершины есть n − 2 стороны, и каждой из них соответствует ровно один треугольник с вершиной A."}
      ]
    },
    "Подобие": {source:[geometryReference,"А. Г. Мерзляк, В. Б. Полонский, М. С. Якир · геометрия, 8 класс · подобие треугольников"],sections:geometryLessons}
  }
};
const drawingColors = { ink:"#23433b", green:"#08764c", blue:"#235cac", orange:"#a04912" };

function triangleDrawing(dx, dy, scale, suffix, style) {
  const {ink, green, blue, orange} = drawingColors;
  const edge = (points, color) => `<path d="${points}" stroke="${color}" stroke-width="2.6"/>`;
  const colored = style === "matching" || style === "included";
  const labels = [[67,12,"A"],[10,121,"B"],[153,121,"C"]];
  if (style === "bisector") labels.push([78,124,"D"]);
  const angles = style === "angles"
    ? edge("M 59 32 Q 69 37 80 31", green) + edge("M 134 108 Q 134 101 140 95", orange)
    : style === "included" ? edge("M 59 32 Q 69 37 80 31", orange) : "";
  const bisector = style === "bisector"
    ? `<path d="M 68 16 L 80 108" stroke="${blue}" stroke-dasharray="4 3" stroke-width="2"/>
       <path d="M 59 32 Q 64 36 70 35 M 70 35 Q 75 35 81 30" stroke="${orange}" stroke-width="1.7"/>`
    : "";
  return `<g transform="translate(${dx} ${dy}) scale(${scale})">
    ${edge("M 19 108 L 68 16", colored ? green : ink)}
    ${edge("M 68 16 L 152 108", colored ? blue : ink)}
    ${edge("M 19 108 L 152 108", style === "matching" ? orange : ink)}
    ${angles}${bisector}
    <g fill="${ink}" stroke="none">${labels.map(([x,y,name]) => `<text x="${x}" y="${y}">${name}${suffix}</text>`).join("")}</g>
  </g>`;
}

function lessonDrawing(kind) {
  let content;
  let height = 174;
  const {ink,green,blue,orange} = drawingColors;
  switch (kind) {
    case "melting":
      height = 166;
      content = `<path d="M 45 132 V 18 M 45 132 H 326 M 41 25 L 45 17 L 49 25 M 319 128 L 327 132 L 319 136" stroke="${ink}" stroke-width="1.8"/>
        <path d="M 45 83 H 281" stroke="#748981" stroke-dasharray="4 4"/>
        <path d="M 55 120 L 111 83 H 217 L 279 39" stroke="${green}" stroke-width="3"/>
        <g fill="${ink}"><text x="12" y="24">t, °C</text><text x="244" y="152">время</text><text x="57" y="80">t плавл.</text><text x="126" y="70">плавление</text></g>`;
      break;
    case "polygon":
      content = `<path d="M 54 133 L 36 61 L 102 20 L 211 48 L 254 131 Z" fill="#e1f3eb" stroke="${green}" stroke-width="3"/>
        <path d="M 54 133 L 102 20 M 54 133 L 211 48" stroke="${blue}" stroke-dasharray="6 4" stroke-width="2.4"/>
        <g fill="${ink}"><text x="44" y="152">A</text><text x="20" y="61">B</text><text x="97" y="14">C</text>
          <text x="216" y="43">D</text><text x="259" y="141">E</text></g>`;
      break;
    case "thales":
      content = `<path d="M 16 86 L 287 17 M 16 86 L 287 154" stroke="${ink}" stroke-width="2"/>
        <path d="M 66 73.3 L 128 57.5 M 66 98.5 L 128 114.1" stroke="${green}" stroke-width="3.5"/>
        <path d="M 128 57.5 L 221 33.8 M 128 114.1 L 221 137.4" stroke="${orange}" stroke-width="3.5"/>
        <path d="M 66 73.3 V 98.5 M 128 57.5 V 114.1 M 221 33.8 V 137.4" stroke="${blue}" stroke-width="2"/>
        <g fill="${ink}"><text x="5" y="88">O</text>
          <text x="58" y="65">A₁</text><text x="120" y="49">A₂</text><text x="213" y="26">A₃</text>
          <text x="57" y="115">B₁</text><text x="119" y="131">B₂</text><text x="212" y="155">B₃</text>
        </g>`;
      break;
    case "bisector":
      content = triangleDrawing(74, 12, 1.12, "", kind);
      break;
    default: {
      const mode = kind === "twoBisectors" ? "bisector" : kind;
      content = triangleDrawing(4, 27, 0.88, "", mode) + triangleDrawing(162, 10, 1.23, "₁", mode);
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="${height}" viewBox="0 0 360 ${height}" fill="none" font-family="system-ui,sans-serif" font-size="12">${content}</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function renderLessonTheory(lesson) {
  const article = element("section", "", "topic-theory");
  article.append(element("h3", "Теория по теме"));
  if (lesson.sections.length >= 5) {
    const contents = element("nav", "", "topic-theory-contents");
    contents.setAttribute("aria-label", "Оглавление темы");
    lesson.sections.forEach((section, index) => {
      const link = element("a", section.title);
      link.href = "#theory-section-" + (index + 1);
      contents.append(link);
    });
    article.append(contents);
  }
  for (const [index, section] of lesson.sections.entries()) {
    const block = element("section", "", "topic-theory-block");
    block.id = "theory-section-" + (index + 1);
    block.append(element("h4", section.title));
    if (section.diagram) {
      const figure = element("figure", "", "topic-theory-figure");
      const diagram = element("img", "");
      diagram.src = lessonDrawing(section.diagram);
      diagram.alt = "Схема: " + section.title;
      diagram.width = 360;
      diagram.height = section.diagram === "melting" ? 166 : 174;
      figure.append(diagram, mathText("figcaption", section.caption));
      block.append(figure);
    }
    if (section.text) block.append(mathText("p", section.text));
    if (section.words || section.formula) {
      const formula = element("div", "", "topic-theory-formula");
      if (section.words) formula.append(mathText("p", section.words));
      if (section.formula) formula.append(mathText("p", section.formula, "formula-line"));
      if (section.symbols) formula.append(mathText("p", section.symbols));
      block.append(formula);
    }
    if (section.proof) {
      const proof = element("details", "", "topic-theory-proof");
      proof.append(element("summary", "Показать доказательство"), mathText("p", section.proof));
      block.append(proof);
    }
    if (section.table) {
      const { headings, rows, caption } = section.table;
      const table = element("table", "", "topic-theory-table");
      const header = element("thead", "");
      const headerRow = element("tr", "");
      for (const name of headings) {
        const cell = element("th", name);
        cell.scope = "col";
        headerRow.append(cell);
      }
      header.append(headerRow);
      const body = element("tbody", "");
      for (const values of rows) {
        const row = element("tr", "");
        values.forEach((value, index) => {
          const cell = element(index === 0 ? "th" : "td", value);
          if (index === 0) cell.scope = "row";
          row.append(cell);
        });
        body.append(row);
      }
      table.append(element("caption", caption), header, body);
      block.append(table);
    }
    if (section.extra) block.append(mathText("p", section.extra, "topic-theory-note"));
    article.append(block);
  }
  const [url, title] = lesson.source;
  const source = element("a", title, "topic-theory-source");
  source.href = url;
  article.append(source);
  return article;
}

// Preserve the plain-text expression for copy and export. Typeset fractions on screen.
function mathText(tag, text, className) {
  const pattern = /(?<![\p{L}\d/])((?:[A-ZА-ЯЁ][A-ZА-ЯЁ₀-₉]*(?:\([A-ZА-ЯЁ₀-₉]+\))?|[a-zα-ω][₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ⁻]*|\d+(?:[.,]\d+)?|\([^()]+\)[a-z]?)\s*)\/\s*((?:[A-ZА-ЯЁ][A-ZА-ЯЁ₀-₉]*(?:\([A-ZА-ЯЁ₀-₉]+\))?|[a-zα-ω][₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ⁻]*|\d+(?:[.,]\d+)?|\([^()]+\)))(?![\p{L}\d/])/gu;
  const node = element(tag, "", className);
  let offset = 0;
  for (const match of text.matchAll(pattern)) {
    const [raw, numerator, denominator] = match;
    node.append(text.slice(offset, match.index));
    // Use the MathML namespace so the browser lays out the fraction and exposes it to screen readers.
    const math = document.createElementNS("http://www.w3.org/1998/Math/MathML", "math");
    math.setAttribute("class", "stacked-fraction");
    const bar = document.createElementNS(math.namespaceURI, "mfrac");
    for (const part of [numerator.trim(), denominator]) {
      const value = document.createElementNS(math.namespaceURI, "mtext");
      value.textContent = part;
      bar.append(value);
    }
    math.append(bar);
    node.append(math);
    offset = match.index + raw.length;
  }
  node.append(text.slice(offset));
  return node;
}
