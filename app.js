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


const supplementaryBank = {
  decimal: ["Действия с десятичными дробями", n => [`Вычисли ${n},25 + 2,5.`, `${n + 2},75`, "Записываем 2,5 как 2,50 и складываем числа по разрядам."]],
  fraction: ["Доля от числа", n => [`Найди 3/5 от числа ${5 * n}.`, 3 * n, `Делим число на 5 и умножаем на 3: ${n} × 3 = ${3 * n}.`]],
  circle: ["Длина окружности", n => [`Радиус окружности равен ${n} см. Чему равна её длина, делённая на π?`, `${2 * n} см`, `Длина окружности равна 2πr. Делим на π и получаем 2 × ${n} = ${2 * n} см.`]],
  particles: ["Атомы в молекулах", n => [`На модели показано ${n} молекул воды. В каждой молекуле H₂O два атома водорода и один атом кислорода. Сколько всего атомов водорода?`, 2 * n, `Умножаем число молекул на два: ${n} × 2 = ${2 * n}.`]],
  segment: ["Длина отрезка", n => [`Точка C лежит между A и B. AB = ${n + 7} см, AC = 7 см. Найди CB.`, `${n} см`, `CB = AB − AC = ${n + 7} − 7 = ${n} см.`]],
  symmetry: ["Осевая симметрия", n => [`Отрази точку (${n}; −3) относительно оси Oy.`, `(−${n}; −3)`, "При отражении относительно Oy абсцисса меняет знак, ордината сохраняется."]],
  box: ["Объём прямоугольного параллелепипеда", n => [`Рёбра прямоугольного параллелепипеда из одной вершины равны ${n}, 3 и 4 см. Найди объём.`, `${12 * n} см³`, `Умножаем три измерения: ${n} × 3 × 4 = ${12 * n} см³.`]],
  cylinder: ["Объём цилиндра", n => [`Радиус основания цилиндра равен 3 см, высота равна ${n} см. Найди V/π в см³.`, 9 * n, `V = πr²h = ${9 * n}π см³. Делим на π.`]],
  log: ["Логарифмическое уравнение", n => [`Реши log₂(x − ${n}) = 3.`, n + 8, `Аргумент равен 2³ = 8. Значит, x = ${n + 8}. Аргумент положителен.`]],
  trig: ["Значения тригонометрических функций", n => [`Вычисли ${2 * n} · sin 30° + 2 · cos 60°.`, n + 1, `Оба значения равны 1/2. Получаем ${n} + 1 = ${n + 1}.`]],
  param: ["Линейное уравнение с параметром", n => [`При каком a уравнение (a − ${n})x = 0 имеет бесконечно много решений?`, n, `Уравнение верно для любого x, когда коэффициент равен нулю: a − ${n} = 0.`]],
  derivative: ["Производная в точке", n => [`Найди f′(2), если f(x) = ${n}x² − 3x.`, 4 * n - 3, `f′(x) = ${2 * n}x − 3. При x = 2 получаем ${4 * n - 3}.`]],
  integral: ["Определённый интеграл", n => [`Вычисли интеграл функции f(x) = ${n}x от 0 до 2.`, 2 * n, `Первообразная равна ${n}x²/2. Подставляем пределы: ${n} × 4/2 − 0 = ${2 * n}.`]],
  parabola: ["Вершина параболы", n => [`Найди точку минимума функции y = (x − ${n})² + 3.`, n, `Квадрат неотрицателен и равен нулю при x = ${n}. В этой точке функция принимает минимум.`]],
  digit: ["Системы счисления", n => [`Переведи число ${n + 10} из десятичной системы в двоичную.`, (n + 10).toString(2), `Делим ${n + 10} на 2 с остатком до нулевого частного и читаем остатки в обратном порядке: ${(n + 10).toString(2)}.`]],
  bits: ["Информационный объём", n => [`В сообщении ${n} символов, на каждый отведено 16 бит. Сколько байтов занимает сообщение?`, 2 * n, `На символ приходится 16 ÷ 8 = 2 байта. Всего ${n} × 2 = ${2 * n} байт.`]],
  image: ["Объём растрового изображения", n => [`Изображение имеет размер ${8 * n} × 20 пикселей и 16 цветов. Сколько байтов занимает массив пикселей без сжатия и служебных данных?`, 80 * n, `16 цветов кодируются 4 битами. Объём равен ${8 * n} × 20 × 4 ÷ 8 = ${80 * n} байт.`]],
  file: ["Пути к файлам", n => [`Из папки Урок${n}/Фото нужно перейти на уровень выше, затем открыть файл План.txt. Запиши относительный путь с разделителем /.`, "../План.txt", "Две точки означают родительскую папку. После / указываем имя файла."]],
  network: ["Скорость передачи данных", n => [`За ${n} с канал передал ${32 * n} кбит. Какова средняя скорость в кбит/с?`, 32, `Делим объём данных на время: ${32 * n} ÷ ${n} = 32 кбит/с.`]],
  logic: ["Логическое условие", n => [`Сколько целых x удовлетворяют условию (x ≥ ${n}) И (x < ${n + 4})?`, 4, `Оба условия выполняются для чисел от ${n} до ${n + 3} включительно. Таких чисел четыре.`]],
  loop: ["Цикл и накопление суммы", n => [`Переменная s сначала равна ${n}. Цикл выполняет команды s = s + i для i = 1, 2, 3, 4. Чему равно s после цикла?`, n + 10, `К начальному значению прибавляются 1 + 2 + 3 + 4 = 10. Получаем ${n + 10}.`]],
  array: ["Проверка элементов массива", n => [`Сколько элементов в массиве [${n}, ${n + 3}, ${n - 2}, ${n + 1}] строго больше ${n}?`, 2, `Порог превышают ${n + 3} и ${n + 1}. Равный порогу элемент не учитываем.`]],
  table: ["Относительная адресация", n => [`Формула =A${n}+B${n} записана в ячейке C${n}. Как она изменится при копировании на две строки вниз?`, `=A${n + 2}+B${n + 2}`, "Номера строк в обеих относительных ссылках увеличиваются на два, буквы столбцов сохраняются."]],
  data: ["Фильтрация записей", n => [`В таблице четыре значения баллов: ${n}, ${n + 2}, ${n + 4}, ${n + 8}. Найди сумму баллов в строках, где балл не меньше ${n + 4}.`, 2 * n + 12, `После отбора остаются ${n + 4} и ${n + 8}. Их сумма равна ${2 * n + 12}.`]],
  recursion: ["Рекурсивное вычисление", n => [`Дано F(0) = ${n}, F(k) = F(k − 1) + 2k при k > 0. Найди F(3).`, n + 12, `Три шага прибавляют 2, 4 и 6. Получаем ${n} + 12 = ${n + 12}.`]],
  graph: ["Кратчайший путь в графе", n => [`В неориентированном графе длины рёбер AB, BC, AC равны ${n}, 3 и ${n + 5}. Найди длину кратчайшего пути из A в C.`, n + 3, `Через B путь имеет длину ${n + 3}, напрямую — ${n + 5}. Выбираем меньшую длину.`]],
  motion: ["Равномерное движение", n => [`Тело движется со скоростью 4 м/с в течение ${n} с. Какой путь оно проходит?`, `${4 * n} м`, `Путь равен произведению скорости и времени: 4 × ${n} = ${4 * n} м.`]],
  acceleration: ["Ускорение тела", n => [`За ${n} с скорость тела увеличилась с 2 до ${2 + 3 * n} м/с. Найди постоянное ускорение.`, "3 м/с²", `Изменение скорости равно ${3 * n} м/с. Делим на время ${n} с и получаем 3 м/с².`]],
  density: ["Плотность тела", n => [`Масса образца равна ${3 * n} г, объём равен ${n} см³. Найди плотность в г/см³.`, 3, `Плотность равна массе, делённой на объём: ${3 * n} ÷ ${n} = 3 г/см³.`]],
  molecules: ["Число молекул", n => [`Образец содержит ${n} моль вещества. Сколько молекул в образце? Прими Nₐ = 6 · 10²³ моль⁻¹.`, `${6 * n} · 10²³`, `Умножаем количество вещества ${n} моль на постоянную Авогадро.`]],
  force: ["Второй закон Ньютона", n => [`На тело массой ${n} кг действует равнодействующая, сообщающая ему ускорение 2 м/с². Найди силу.`, `${2 * n} Н`, `По второму закону Ньютона F = ma = ${n} × 2 = ${2 * n} Н.`]],
  pressure: ["Давление на опору", n => [`Тело давит на опору с силой ${10 * n} Н. Площадь контакта равна 0,1 м². Найди давление.`, `${100 * n} Па`, `p = F/S = ${10 * n} ÷ 0,1 = ${100 * n} Па.`]],
  torque: ["Равновесие рычага", n => [`Сила ${2 * n} Н приложена перпендикулярно рычагу на расстоянии 0,3 м от оси. Какой должна быть противоположная по моменту сила с плечом 0,6 м для равновесия?`, `${n} Н`, `Приравниваем моменты: ${2 * n} × 0,3 = F × 0,6. Получаем F = ${n} Н.`]],
  work: ["Механическая работа", n => [`Сила 5 Н переместила тело на ${n} м по направлению действия силы. Найди работу.`, `${5 * n} Дж`, `A = Fs = 5 × ${n} = ${5 * n} Дж.`]],
  energy: ["Кинетическая энергия", n => [`Тело массой ${n} кг движется со скоростью 4 м/с. Найди кинетическую энергию.`, `${8 * n} Дж`, `Eₖ = mv²/2 = ${n} × 16 ÷ 2 = ${8 * n} Дж.`]],
  wave: ["Длина волны", n => [`Волна распространяется со скоростью ${5 * n} м/с. Частота равна 5 Гц. Найди длину волны.`, `${n} м`, `λ = v/ν = ${5 * n} ÷ 5 = ${n} м.`]],
  period: ["Период колебаний", n => [`Маятник совершил 20 колебаний за ${2 * n} с. Найди период.`, `${n / 10} с`, `Делим время ${2 * n} с на число колебаний 20.`]],
  heat: ["Количество теплоты при нагревании", n => [`Нагрели 2 кг воды на ${n} °C. Прими c = 4200 Дж/(кг·°C). Сколько теплоты получила вода?`, `${8400 * n} Дж`, `Q = cmΔT = 4200 × 2 × ${n} = ${8400 * n} Дж.`]],
  phase: ["Теплота плавления", n => [`Расплавили ${n} г льда при температуре плавления. Удельная теплота плавления 340 Дж/г. Найди количество теплоты.`, `${340 * n} Дж`, `Q = λm = 340 × ${n} = ${340 * n} Дж.`]],
  vapor: ["Парообразование при температуре кипения", n => [`Вода массой ${n} г находится при 100 °C. Сколько килоджоулей нужно, чтобы превратить её в пар? Прими L = 2300 кДж/кг.`, `${23 * n / 10} кДж`, `Переводим массу в килограммы и умножаем её на L: Q = 2300 × (${n}/1000) = ${23 * n / 10} кДж.`]],
  condense: ["Теплота конденсации", n => [`При 100 °C сконденсировалось ${n} г водяного пара. Сколько килоджоулей выделилось? Прими L = 2300 кДж/кг.`, `${23 * n / 10} кДж`, `Умножаем удельную теплоту на массу в килограммах: Q = 2300 × (${n}/1000) = ${23 * n / 10} кДж.`]],
  thermo: ["Первый закон термодинамики", n => [`Газ получил ${10 * n} Дж теплоты и совершил работу ${4 * n} Дж. На сколько изменилась внутренняя энергия?`, `увеличилась на ${6 * n} Дж`, `ΔU = Q − A = ${10 * n} − ${4 * n} = ${6 * n} Дж.`]],
  field: ["Работа электрического поля", n => [`Заряд ${n} мкКл проходит разность потенциалов 6 В. Найди модуль работы поля в мкДж.`, 6 * n, `Модуль работы равен |qU|. При заряде в мкКл получаем ${n} × 6 = ${6 * n} мкДж.`]],
  ohm: ["Закон Ома", n => [`На резисторе ${n} Ом напряжение ${3 * n} В. Найди силу тока.`, "3 А", `I = U/R = ${3 * n} ÷ ${n} = 3 А.`]],
  magnet: ["Сила Ампера", n => [`Проводник длиной 0,5 м перпендикулярен полю с индукцией 0,2 Тл. Сила тока ${n} А. Найди силу Ампера.`, `${n / 10} Н`, `F = BIl = 0,2 × ${n} × 0,5 = ${n / 10} Н.`]],
  induction: ["Закон электромагнитной индукции", n => [`Поток через один виток изменился на ${4 * n} мВб за 2 с. Найди модуль средней ЭДС в мВ.`, 2 * n, `Делим модуль изменения потока на время: ${4 * n} ÷ 2 = ${2 * n} мВ.`]],
  optics: ["Отражение света", n => [`Луч падает на плоское зеркало под углом ${n}° к нормали. Чему равен угол между падающим и отражённым лучами?`, `${2 * n}°`, `Угол отражения равен углу падения. Лучи по разные стороны нормали, поэтому складываем оба угла.`]],
  photon: ["Энергия фотона", n => [`Частота света увеличилась в ${n} раз. Во сколько раз изменилась энергия фотона?`, `увеличилась в ${n} раз`, "По формуле E = hν энергия прямо пропорциональна частоте."]],
  atom: ["Переход между уровнями атома", n => [`Энергия атома уменьшилась с ${n + 5} эВ до ${n} эВ. Какова энергия испущенного фотона?`, "5 эВ", `Энергия фотона равна разности уровней: ${n + 5} − ${n} = 5 эВ.`]],
  decay: ["Период полураспада", n => [`В образце ${8 * n} нераспавшихся ядер. Сколько ядер в среднем останется через три периода полураспада?`, n, `За каждый период число ядер уменьшается вдвое. Делим ${8 * n} на 2³ = 8.`]]
};

for (const [type, [title, generate]] of Object.entries(supplementaryBank)) {
  examples[type] = {
    title,
    variant(seed, difficulty) {
      const start = { easy: 3, same: 10, hard: 43 }[difficulty];
      const [condition, answer, solution] = generate(start + seed % 43);
      return { condition, answer: String(answer).replace(/(\d)\.(\d)/g, "$1,$2"), solution };
    }
  };
}

const examPractice = {
  math: [
    ["decimal", "log"], ["oge-ma-3.1", "param"], ["parabola", "oge-ma-4.2"],
    ["derivative", "integral"], ["oge-ma-8.4", "logic"], ["oge-ma-8.2", "oge-ma-8.1"],
    ["oge-ma-7.5", "box", "cylinder"]
  ],
  info: [["file", "network"], ["digit", "bits", "logic", "image"], ["loop", "array", "recursion"], ["table", "data"]],
  physicsOge: [["motion", "force", "energy"], ["heat", "phase"], ["ohm", "magnet", "optics"], ["decay", "atom"]],
  physicsEge: {
    "1.1": ["motion", "acceleration"], "1.2": ["force", "pressure"], "1.3": ["torque", "pressure"],
    "1.4": ["energy", "work"], "1.5": ["period", "wave"], "2.1": ["molecules", "phase"],
    "2.2": ["thermo", "heat"], "3.1": ["field"], "3.2": ["ohm"], "3.3": ["magnet"],
    "3.4": ["induction"], "3.5": ["wave", "period"], "3.6": ["optics"],
    "4.1": ["photon"], "4.2": ["atom"], "4.3": ["decay"]
  }
};

const schoolPractice = {
  Математика: {
    5: ["oge-ma-1.1", "segment", "fraction", "oge-ma-7.5", "decimal", "box"],
    6: ["oge-ma-1.1", "segment", "oge-ma-1.2", "symmetry", "oge-ma-2.1", "angles", "oge-ma-1.3", "oge-ma-6.2", "box"],
    7: ["oge-ma-1.2", "angles", "oge-ma-2.3", "oge-ma-8.1", "oge-ma-3.3", "oge-ma-5.1", "angles", "oge-ma-8.4"],
    8: ["oge-ma-2.5", "oge-ma-2.2", "oge-ma-7.3", "oge-ma-3.1", "oge-ma-7.5", "oge-ma-2.4", "similar", "oge-ma-3.3", "oge-ma-7.4", "oge-ma-8.2"],
    9: ["parabola", "oge-ma-7.6", "oge-ma-4.2", "trig", "circle", "oge-ma-8.3"],
    10: ["oge-ma-2.5", "box", "log", "box", "trig", "oge-ma-8.2"],
    11: ["derivative", "derivative", "cylinder", "integral", "oge-ma-8.2", "log"]
  },
  Физика: {
    7: ["particles", "motion", "density", "force", "pressure", "work"],
    8: ["heat", "phase", "ohm", "magnet"],
    9: ["acceleration", "force", "force", "energy", "wave", "optics", "decay"],
    10: ["acceleration", "force", "torque", "molecules", "thermo", "field", "ohm"],
    11: ["magnet", "induction", "period", "wave", "optics", "photon", "atom"]
  },
  Информатика: {
    7: ["file", "bits", "image"],
    8: ["digit", "logic", "loop", "loop"],
    9: ["network", "graph", "array", "table"],
    10: ["bits", "digit", "image", "logic", "graph", "network"],
    11: ["graph", "recursion", "data", "bits"]
  }
};

const practiceByTopic = [
  [/относительн.*адреса|электронн.*таблиц|ячейк/, "table"],
  [/файлов|файлы|каталог/, "file"],
  [/систем.*счислен/, "digit"],
  [/растров|кодирован.*изображ|кодирован.*цвет/, "image"],
  [/информационн.*объём|единиц.*информац/, "bits"],
  [/скорост.*передач/, "network"],
  [/логическ.*высказыван|логическ.*операц/, "logic"],
  [/рекурс/, "recursion"],
  [/графы|граф$|кратчайш.*пут/, "graph"],
  [/массив/, "array"],
  [/теплов.*баланс|первый закон термодинамики/, "thermo"],
  [/количество теплоты|теплоёмк/, "heat"],
  [/плавлен|кристаллизац/, "phase"],
  [/^конденсация$/, "condense"],
  [/^испарение$|^кипение$/, "vapor"],
  [/молекул.*идеальн|авогадро/, "molecules"],
  [/равноускор|ускорени[ея]/, "acceleration"],
  [/равномерн.*прямолин|равномерное движение$/, "motion"],
  [/второй закон ньютона/, "force"],
  [/плотност/, "density"],
  [/кинетическ.*энерги/, "energy"],
  [/работа силы|механическ.*работ/, "work"],
  [/момент силы|рычаг/, "torque"],
  [/период.*колебан/, "period"],
  [/длина волны|скорость распространения волны/, "wave"],
  [/закон ома.*участ|^закон ома$/, "ohm"],
  [/сил[аы] ампера/, "magnet"],
  [/закон.*индукци.*фарадея|поток.*магнит/, "induction"],
  [/отражение света|законы отражения/, "optics"],
  [/энергия фотона|^фотоны$/, "photon"],
  [/постулат.*бора/, "atom"],
  [/полураспад|радиоактивн.*распад/, "decay"],
  [/логарифмическ.*уравнен|^логарифмы$/, "log"],
  [/тригонометрическ.*аргумент|синус.*косинус/, "trig"],
  [/параметр/, "param"],
  [/первообразн|интеграл/, "integral"],
  [/производна|дифференцирован/, "derivative"],
  [/парабол|квадратичн.*функци/, "parabola"],
  [/квадратн.*уравнен|теорема виета|дискриминант/, "oge-ma-3.1"],
  [/арифметическ.*прогресси/, "oge-ma-4.2"],
  [/объём.*параллелепипед|параллелепипед|^призма$/, "box"],
  [/цилиндр|тела.*вращения/, "cylinder"],
  [/сумма углов треугольника/, "angles"],
  [/подобие/, "similar"],
  [/длина окружности/, "circle"],
  [/вписанн.*угол/, "oge-ma-7.4"],
  [/процент/, "oge-ma-1.2"],
  [/квадратн.*корн|арифметическ.*корн/, "oge-ma-2.5"],
  [/обыкновенн.*дроб|часть от числа/, "fraction"],
  [/десятичн.*дроб/, "decimal"],
  [/множества|диаграмм.*венна/, "oge-ma-8.4"],
  [/комбинаторик|правило умножения/, "oge-ma-8.3"],
  [/вероятност/, "oge-ma-8.2"],
  [/среднее арифметическ|средние значения/, "oge-ma-8.1"]
];

function practiceForTopic(block, topic, record) {
  const name = subject.value;
  const mode = program.value;
  const exact = "oge-ma-" + record?.code;
  if (mode === "ОГЭ" && name === "Математика" && Object.hasOwn(examples, exact)) {
    return { types: [exact] };
  }
  if (/^(Треугольник|Фигуры на плоскости)$/.test(topic)) {
    return { types: ["similar", "angles"] };
  }
  const matches = practiceByTopic.find(([pattern, type]) =>
    (name.startsWith("Математика") ? mathematicalPractice.has(type)
      : name === "Физика" ? physicalPractice.has(type) : computingPractice.has(type))
    && pattern.test(topic.toLowerCase()));
  if (matches) return { types: [matches[1]] };

  if (mode === "По классам") {
    const index = Object.keys(schoolCatalog[name][grade.value]).indexOf(block);
    return { types: [schoolPractice[name][grade.value][index]], sectionPractice: true };
  }

  const section = Number(record.code.split(".")[0]) - 1;
  const types = name === "Физика"
    ? mode === "ОГЭ" ? examPractice.physicsOge[section]
      : examPractice.physicsEge[record.code.split(".").slice(0, 2).join(".")]
    : name === "Информатика" ? examPractice.info[section] : examPractice.math[section];
  return { types, sectionPractice: true };
}

const mathematicalPractice = new Set(["decimal", "fraction", "circle", "segment", "symmetry", "box", "cylinder", "log", "trig", "param", "derivative", "integral", "parabola", "angles", "similar", ...Object.keys(ogeMathBank).map(code => "oge-ma-" + code)]);
const physicalPractice = new Set(Object.values(examPractice.physicsEge).flat().concat("density", "phase", "particles", "vapor", "condense"));
const computingPractice = new Set(examPractice.info.flat().concat("graph"));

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
  if (program.value === "По классам") {
    const lesson = grade.value === "8" ? detailedSchoolTheory[subject.value]?.[topic] : undefined;
    const note = schoolTheory[subject.value]?.[grade.value]?.[block];
    if (lesson) {
      detail.append(renderLessonTheory(lesson));
    } else if (note) {
      const theory = element("section", "", "theory");
      theory.append(element("h3", "Краткая теория раздела"), mathText("p", note));
      detail.append(theory);
    }
  }
  const { types, sectionPractice } = practiceForTopic(block, topic, record);
  detail.append(element("h3", sectionPractice ? "Задачи по разделу" : "Задачи с решениями"));
  if (sectionPractice) {
    detail.append(element("p", "Пока здесь практика по разделу. Конкретный приём указан у каждой задачи.", "muted"));
  }
  const practice = types.flatMap(type => {
    const template = examples[type];
    const variants = template.condition ? [template] : [0, 1, 2].slice(0, types.length === 1 ? 3 : 1)
      .map(seed => template.variant(seed, "same"));
    return variants.map(variant => ({ ...variant, title: template.title, type }));
  });
  for (const example of practice) {
    const { type } = example;
    const card = element("div", "", "example");
    const solution = element("details", "");
    solution.append(element("summary", "Показать решение"), mathText("p", example.solution));
    if (example.answer) solution.append(mathText("strong", "Ответ: " + example.answer));
    const add = element("button", "Добавить в занятие", "secondary");
    add.addEventListener("click", () => {
      addTask(example.condition, type);
      add.textContent = "Добавить ещё раз";
    });
    card.append(element("strong", example.title), mathText("p", example.condition), solution, add);
    detail.append(card);
  }
}

const schoolGeometryBlocks = new Set([
  "Углы и треугольники", "Параллельные прямые и углы треугольника",
  "Четырёхугольники", "Площадь", "Подобные треугольники", "Окружность",
  "Векторы и координаты", "Соотношения в треугольнике", "Длина окружности и площадь круга",
  "Прямые и плоскости", "Многогранники", "Тела вращения"
]);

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
  const mathBranches = school && subject.value === "Математика" && Number(grade.value) >= 7;
  const disciplines = new Map();
  if (mathBranches) {
    for (const name of ["Алгебра", "Геометрия"]) {
      const group = element("details", "", "math-discipline");
      group.open = true;
      group.append(element("summary", name));
      disciplines.set(name, group);
    }
  }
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
    } else if (mathBranches) {
      disciplines.get(schoolGeometryBlocks.has(block) ? "Геометрия" : "Алгебра").append(group);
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
  for (const group of disciplines.values()) {
    if (group.children.length > 1) host.append(group);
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
    description.append(mathText("p", condition), element("small", type ? examples[type].title : "Тип для подбора не указан", "muted"));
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
    solution.append(mathText("summary", "Ответ: " + task.answer), mathText("p", task.solution));
    row.append(element("strong", task.topic), mathText("p", task.condition), solution, add, remove);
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
    item.append(mathText("div", task.condition));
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
    explanation.append(mathText("summary", "Ответ: " + task.answer), mathText("p", task.solution));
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
    const originalType = eligible[0].type;
    const pool = [mathematicalPractice, physicalPractice, computingPractice].find(group => group.has(originalType));
    const saved = savedTasks.find(task => pool?.has(task.type) && !types.has(task.type) && !used.has(task.condition));
    const reviewType = [...(pool ?? [])].find(type => !types.has(type)) || originalType;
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
for (const [type, example] of Object.entries(examples)) {
  if (type === "similar" || type === "angles") continue;
  const prefix = type.startsWith("oge-ma-") ? `ОГЭ ${type.slice(7)} · ` : "";
  taskTypeSelect.append(new Option(prefix + example.title, type));
}

program.value = "ОГЭ";
updateFilters();
showTopic("Геометрия", "Треугольник", examCatalog.ОГЭ.Математика["7 · Геометрия"].find(topic => topic.code === "7.2"));
renderLesson();

