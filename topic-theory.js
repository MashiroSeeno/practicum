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
    text: "У подобных треугольников соответствующие углы равны, а соответствующие стороны пропорциональны. Запись △ABC ∼ △A₁B₁C₁ задаёт порядок соответствия: A ↔ A₁, B ↔ B₁, C ↔ C₁.",
    words: "Коэффициент подобия первого треугольника ко второму — отношение стороны первого к соответствующей стороне второго. В обратном направлении коэффициент равен 1/k.",
    formula: "k = AB/A₁B₁ = BC/B₁C₁ = AC/A₁C₁",
    diagram: "matching",
    caption: "Стороны одного цвета соответствуют друг другу. Если AB = 6 см и A₁B₁ = 9 см, то k = 2/3. При BC = 8 см получаем B₁C₁ = 12 см."
  },
  {
    title: "Теорема Фалеса",
    text: "Если на одной стороне угла отложить последовательные равные отрезки и через их концы провести параллельные прямые, на другой стороне угла получатся равные отрезки. В обобщении соответствующие отрезки пропорциональны.",
    formula: "A₁A₂/A₂A₃ = B₁B₂/B₂B₃",
    diagram: "thales",
    caption: "Прямые A₁B₁, A₂B₂ и A₃B₃ параллельны. Например, если A₁A₂ : A₂A₃ = 2 : 3, то B₁B₂ : B₂B₃ = 2 : 3."
  },
  {
    title: "Первый признак · по двум углам",
    text: "Если два угла одного треугольника равны двум соответствующим углам другого, треугольники подобны. Третий угол тоже равен соответствующему, потому что сумма углов каждого треугольника равна 180°.",
    formula: "∠A = ∠A₁ и ∠C = ∠C₁ ⇒ △ABC ∼ △A₁B₁C₁",
    diagram: "angles",
    caption: "Зелёные дуги отмечают углы при A и A₁, оранжевые — при C и C₁. Пропорциональность сторон следует из подобия."
  },
  {
    title: "Второй признак · по двум сторонам и углу между ними",
    text: "Две стороны первого треугольника пропорциональны двум соответствующим сторонам второго, а углы, заключённые между этими сторонами, равны.",
    formula: "AB/A₁B₁ = AC/A₁C₁ и ∠A = ∠A₁ ⇒ △ABC ∼ △A₁B₁C₁",
    diagram: "included",
    caption: "Зелёная и синяя стороны образуют угол при A. Сравнивают именно этот угол с углом при A₁."
  },
  {
    title: "Третий признак · по трём сторонам",
    text: "Если отношения всех трёх пар соответствующих сторон одинаковы, треугольники подобны.",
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
    case "thales":
      content = `<path d="M 16 86 L 287 17 M 16 86 L 287 154" stroke="${ink}" stroke-width="2"/>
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
  for (const section of lesson.sections) {
    const block = element("section", "", "topic-theory-block");
    block.append(element("h4", section.title));
    if (section.text) block.append(element("p", section.text));
    if (section.words || section.formula) {
      const formula = element("div", "", "topic-theory-formula");
      if (section.words) formula.append(element("p", section.words));
      if (section.formula) formula.append(element("p", section.formula, "formula-line"));
      if (section.symbols) formula.append(element("p", section.symbols));
      block.append(formula);
    }
    if (section.diagram) {
      const figure = element("figure", "", "topic-theory-figure");
      const diagram = element("img", "");
      diagram.src = lessonDrawing(section.diagram);
      diagram.alt = "Схема: " + section.title;
      diagram.width = 360;
      diagram.height = section.diagram === "melting" ? 166 : 174;
      figure.append(diagram, element("figcaption", section.caption));
      block.append(figure);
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
    if (section.extra) block.append(element("p", section.extra, "topic-theory-note"));
    article.append(block);
  }
  const [url, title] = lesson.source;
  const source = element("a", title, "topic-theory-source");
  source.href = url;
  article.append(source);
  return article;
}
