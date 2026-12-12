(() => {
  const PROMPTS = [
    {
      id: '1.1',
      chapter: '1',
      title: '1.1 Составить план подготовки',
      tags: [],
      materialsLabel: 'Материалы: тема, время и список вопросов',
      prompt: 'Готовлюсь к семинару по [дисциплина]. Время: [время в минутах]. Тема: [тема]. Вопросы преподавателя: [список или «пока нет»]. Обязательное чтение: [список или «не задано»].\n\nДай план из 3–4 шагов. Для каждого укажи время и что записать на бумаге или в конспекте. Уложись в общий лимит. Сохрани порядок и номера вопросов. Если время позволяет, оставь не менее 5 минут на устный ответ без чата. Если вопросов нет, пометь план как предварительный.',
      example: [
        'Вот как за 30 минут подготовиться по теме «Федерализм»:',
        { ol: [
          ['Первые 5 минут: ', 'выпиши понятия «федерация» и «субъект федерации».'],
          ['Следующие 10 минут: ', 'составь по заданному чтению схему полномочий.'],
          ['Ещё 10 минут: ', 'набросай тезисы к вопросам 1 и 2.'],
          ['Последние 5 минут: ', 'оставь на устный ответ на вопрос 2.']
        ]},
        'Отметь, где пришлось подглядывать.'
      ]
    },
    {
      id: '1.2',
      chapter: '1',
      title: '1.2 Разобрать список вопросов с фото',
      tags: ['photo'],
      materialsLabel: 'Материалы: фото или скриншот списка вопросов',
      prompt: 'Прикрепил фото [Вставь фото с вопросами]. Предмет: [дисциплина].\n\nПерепиши вопросы дословно с исходной нумерацией. Неразборчивое пометь «[неразборчиво]» и укажи, что переснять. Для вопросов [номера или «все читаемые»] определи, чего ждут: определения, объяснения причины, сравнения или примера. Предложи по одному первому шагу. Готовых ответов не давай.',
      example: [
        { ul: [
          ['Вопрос 2: ', '«Чем федерация отличается от унитарного государства?» Здесь просят сравнить. Начни с того, как в каждом случае закреплены полномочия регионов.'],
          ['Вопрос 3: ', '«Назовите [неразборчиво]». Пересними нижнюю треть листа.']
        ]}
      ]
    },
    {
      id: '1.3',
      chapter: '1',
      title: '1.3 Построить короткий устный ответ',
      tags: ['doc'],
      materialsLabel: 'Материалы: вопрос, ваши тезисы и критерии',
      prompt: 'Вопрос № [номер]: [точная формулировка]. Мои тезисы: [2–5 тезисов]. Требования: [критерии]. Время ответа: [время].\n\nУпорядочь тезисы в план устного ответа. Укажи один пробел в логике. Отметь, что сверить с источником. Задай одно вероятное уточнение преподавателя. Сплошной текст выступления не пиши.',
      example: [
        'За минуту успеешь дать определение, назвать критерий различия и привести пример из курса.',
        { ul: [
          ['Что уже есть: ', 'критерий различия у тебя сформулирован.'],
          ['Что сверить: ', 'подбери пример и проверь, как в выбранной стране закреплены полномочия регионов.'],
          ['Уточнение преподавателя: ', 'вправе ли унитарное государство передавать регионам часть полномочий?']
        ]}
      ]
    },
    {
      id: '2.1',
      chapter: '2',
      title: '2.1 Понять незнакомое понятие',
      tags: [],
      materialsLabel: 'Материалы: термин и ваш текущий уровень',
      prompt: 'Объясни [термин] для курса [дисциплина]. Я уже знаю [что знаю]. Путаю с [похожий термин или «не знаю с чем»].\n\nДай определение в одном предложении, один конкретный пример и один пограничный случай. Назови признак, по которому их различают. Отметь, если определение зависит от автора или учебника. Задай один вопрос на применение и дождись ответа.',
      example: [
        'В федерации полномочия центра и субъектов закреплены конституционно, как в Германии.',
        'Сложнее отличить федерацию от унитарного государства с широкой автономией регионов.',
        'Какую норму ты проверишь, чтобы понять, с каким устройством имеешь дело?'
      ]
    },
    {
      id: '2.2',
      chapter: '2',
      title: '2.2 Прочитать схему или карту',
      tags: ['photo'],
      materialsLabel: 'Материалы: фото карты, таблицы или схемы с легендой',
      prompt: 'Вложение: [фото карты, таблицы или схемы]. Непонятно: [конкретная деталь].\n\nСначала перечисли читаемые подписи, обозначения и значения. Отметь, каких данных не хватает. Затем пошагово покажи, как ответить на [мой вопрос] по видимым элементам. Отдели наблюдение от вывода. Если нужна нечитаемая легенда или подпись, укажи, что переснять.',
      example: [
        { ul: [
          ['Что видно: ', 'область А на карте темнее области Б.'],
          ['Чего не хватает: ', 'легенда обрезана, поэтому по цвету нельзя сказать, выше ли плотность населения в области А.'],
          ['Что переснять: ', 'пришли кадр, на котором видны цветовая шкала и единицы измерения.']
        ]}
      ]
    },
    {
      id: '2.3',
      chapter: '2',
      title: '2.3 Найти объяснение в учебнике',
      tags: ['book'],
      materialsLabel: 'Материалы: учебник или глава в PDF',
      prompt: 'Учебник: [автор, название]. Вложение: [файл]. Разбери [вопрос] по [глава или диапазон страниц].\n\nЕсли диапазона нет, найди нужный раздел в оглавлении и назови его. Дай до 3 тезисов по тексту. Для каждого укажи страницу и уточни, печатная она или в PDF. Если страницы или текст не видны, попроси нужный фрагмент. Задай один вопрос, на который я смогу ответить своими словами.',
      example: [
        'В условном учебнике на с. 24, в главе «Формы государства», автор различает форму правления и территориальное устройство.',
        'Почему «республика» и «федерация» могут одновременно описывать одну страну?'
      ]
    },
    {
      id: '3.1',
      chapter: '3',
      title: '3.1 Проверить ход мысли',
      tags: ['doc'],
      materialsLabel: 'Материалы: текст вашего ответа и вопрос',
      prompt: 'Вопрос преподавателя: [вопрос]. Мой ответ: [текст]. Критерии: [требования или «не даны»].\n\nДай 4 коротких пункта: что получилось, где главный пробел, почему он мешает ответить, что уточнить. Процитируй конкретную фразу из моего ответа. Отдели пробел в рассуждении от факта, для которого нужен источник. Задай один вопрос, чтобы я сам исправил ответ.',
      example: [
        { ol: [
          ['Что получилось: ', 'ты назвал один общий признак.'],
          ['Главный пробел: ', 'из него нельзя заключить, что полномочия полностью совпадают.'],
          ['Что уточнить: ', 'во фразе «у них одинаковые полномочия» раскрой, какие именно полномочия ты имеешь в виду.'],
          ['Вопрос для правки: ', 'какой их вид ты можешь сравнить по материалам курса?']
        ]}
      ]
    },
    {
      id: '3.2',
      chapter: '3',
      title: '3.2 Проверить рукописный ответ',
      tags: ['photo', 'doc'],
      materialsLabel: 'Материалы: фото рукописи и точное условие',
      prompt: 'Вложение: [фото моего рукописного ответа]. Задание: [точная формулировка].\n\nПерепиши нужный фрагмент дословно. Неразборчивое пометь «[неразборчиво]». Найди одну явную ошибку в читаемом тексте. Объясни, чего не хватает по условию, и дай одну подсказку. Если для проверки нужен нечитаемый фрагмент, сначала попроси переснять его и дождись нового фото.',
      example: [
        'На фото читается: «Причина: рост городов». В задании просят назвать две причины.',
        'Последнюю строку не разобрать. Возможно, там и есть вторая причина.',
        'Пришли нижнюю часть листа крупным планом, чтобы я мог проверить ответ целиком.'
      ]
    },
    {
      id: '3.3',
      chapter: '3',
      title: '3.3 Сверить тезисы с источником',
      tags: ['book', 'doc'],
      materialsLabel: 'Материалы: текст тезисов и файл источника',
      prompt: 'Мой ответ: [текст]. Файл прилагаю. Задано [глава или страницы] из [автор, название].\n\nРазбей ответ на проверяемые утверждения. Для каждого дай один статус: «подтверждается», «противоречит тексту» или «не нашёл подтверждения на доступных страницах». К первым двум добавь номер страницы и короткую опору из текста. Если раздел недоступен, скажи, какой отрывок прислать. Выбери один тезис, который мне нужно пересмотреть первым.',
      example: [
        { ul: [
          ['Противоречит тексту (с. 24): ', 'тезис «автор считает эти понятия синонимами» — в условном фрагменте у них разные определения.'],
          ['Не нашёл подтверждения: ', 'для утверждения об истории терминов на доступной странице данных нет.']
        ]},
        'Начни пересмотр именно с первого тезиса.'
      ]
    },
    {
      id: '4.1',
      chapter: '4',
      title: '4.1 Репетиция вопросов преподавателя',
      tags: [],
      materialsLabel: 'Материалы: тема, курс и лимит времени',
      prompt: 'Проведи устную репетицию по [тема, вопросы или список понятий] для [курс, уровень]. Лимит: [время] или максимум [число] раундов.\n\nНачни только с первого вопроса. Задавай вопросы по одному и жди ответа. После каждого ответа назови одну сильную сторону и один пробел. При ошибке сначала дай одну подсказку и предложи вторую попытку. В конце назови две темы для повторения.',
      example: [
        'Вопрос 1.',
        'В описании страны есть слова «республика» и «федерация». Как понять, какое из них относится к форме правления, а какое к территориальному устройству?'
      ]
    },
    {
      id: '4.2',
      chapter: '4',
      title: '4.2 Сделать карточки по конспекту',
      tags: ['photo'],
      materialsLabel: 'Материалы: фото конспекта и тема',
      prompt: 'Вложение: [фото конспекта]. Тема: [тема].\n\nСделай [число, например 5] карточек по читаемым фрагментам. На лицевой стороне один вопрос, на обороте короткий ответ. Если материал позволяет, добавь хотя бы один вопрос на сравнение и один на применение. Придуманный пример для вопроса на применение пометь как учебный. Укажи, какие места не читаются. Спроси, начать ли проверку по одной карточке.',
      example: [
        'Карточка 1:',
        { ul: [
          ['Лицевая сторона: ', 'Как различить форму правления и территориальное устройство?'],
          ['Оборот: ', 'Форма правления описывает, как устроена высшая власть, а территориальное устройство показывает отношения центра и территорий.']
        ]},
        'Начнём проверку по одной карточке?'
      ]
    },
    {
      id: '4.3',
      chapter: '4',
      title: '4.3 Объяснить тему без чата и свериться',
      tags: ['book'],
      materialsLabel: 'Материалы: файл учебника, тема и раздел',
      hasVoiceModes: true,
      variants: {
        voice: {
          prompt: 'Вложение: [файл]. Тема: [тема]. Раздел: [глава или страницы].\n\nНайди один читаемый отрывок и задай по нему один вопрос для минутного ответа. Укажи место в учебнике. Если раздел не виден, попроси прислать сам отрывок. Ответ пока не раскрывай. Я отвечу вслух через голосовой ввод и отправлю ответ. Дождись его, затем назови пропущенную мысль, укажи страницу и предложи перечитать нужный абзац.',
          example: [
            'Открой главу 2, с. 24, второй абзац.',
            'Почему форма правления и территориальное устройство отвечают на разные вопросы?',
            'Ответь вслух за минуту и отправь ответ через голосовой ввод.'
          ]
        },
        silent: {
          prompt: 'Вложение: [файл]. Тема: [тема]. Раздел: [глава или страницы].\n\nНайди один читаемый отрывок и задай по нему один вопрос для минутного ответа. Укажи место в учебнике. Если раздел не виден, попроси прислать сам отрывок. Ответ пока не раскрывай. Я закрою чат, отвечу вслух и затем напишу по памяти, что сказал. Дождись моего текста, затем назови пропущенную мысль, укажи страницу и предложи перечитать нужный абзац.',
          example: [
            'Открой главу 2, с. 24, второй абзац.',
            'Почему форма правления и территориальное устройство отвечают на разные вопросы?',
            'Закрой чат и ответь вслух за минуту. Потом напиши, что сказал.'
          ]
        }
      }
    }
  ];

  const TAG_LABELS = {
    photo: 'Фото',
    book: 'Учебник',
    doc: 'Текст'
  };

  const drafts = new Map();

  function findFields(text) {
    const fields = [];
    for (const match of text.matchAll(/\[([^\[\]\n]+)\]/g)) {
      // The AI must write this literal marker when it cannot read a photo.
      if (match[1] === 'неразборчиво') continue;
      fields.push({ start: match.index, end: match.index + match[0].length, label: match[1] });
    }
    return fields;
  }

  function newDraft(text) {
    return { text, fields: findFields(text), full: false };
  }

  // Keep the ranges of filled fields in sync with edits to the surrounding prose.
  // Replacing a passage across field boundaries turns that passage into plain text.
  function editText(draft, nextText) {
    const previous = draft.text;
    if (previous === nextText) return;
    let start = 0;
    while (start < previous.length && previous[start] === nextText[start]) start++;
    let end = previous.length;
    const delta = nextText.length - previous.length;
    while (end > start && end + delta > start && previous[end - 1] === nextText[end + delta - 1]) {
      end--;
    }
    draft.fields = draft.fields.filter(field => {
      if (field.end <= start) return true;
      if (field.start >= end) {
        field.start += delta;
        field.end += delta;
        return true;
      }
      if (start >= field.start && end <= field.end) {
        field.end += delta;
        return field.end > field.start;
      }
      return false;
    });
    draft.text = nextText;
  }

  function fieldValue(draft, field) {
    const value = draft.text.slice(field.start, field.end);
    return value === '[' + field.label + ']' ? '' : value;
  }

  function replaceField(draft, field, value) {
    const text = value || '[' + field.label + ']';
    const end = field.end;
    const delta = text.length - (end - field.start);
    draft.text = draft.text.slice(0, field.start) + text + draft.text.slice(end);
    field.end += delta;
    for (const other of draft.fields) {
      if (other.start >= end) {
        other.start += delta;
        other.end += delta;
      }
    }
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.readOnly = true;
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.append(helper);
    try {
      helper.select();
      if (!document.execCommand('copy')) throw new Error('Copy unavailable');
    } finally {
      helper.remove();
    }
  }

  function createEditor(root, copyLabel) {
    root.append(document.getElementById('editor-template').content.cloneNode(true));
    const progress = root.querySelector('.progress');
    const body = root.querySelector('.prompt-body');
    const toggle = root.querySelector('.edit-btn');
    const copy = root.querySelector('.copy-btn');
    const reset = root.querySelector('.reset-btn');
    const status = root.querySelector('.status-line');
    copy.querySelector('span').textContent = copyLabel;
    let key;
    let original;
    let draft;
    let timer;

    function announce(message) {
      clearTimeout(timer);
      status.textContent = message;
      if (message) timer = setTimeout(() => { status.textContent = ''; }, 3000);
    }

    function updateControls() {
      const completed = draft.fields.filter(field => fieldValue(draft, field).trim()).length;
      const label = draft.full ? 'Весь текст' : 'Заполнено полей: ' + completed + ' из ' + draft.fields.length;
      if (progress.textContent !== label) progress.textContent = label;
      reset.disabled = draft.text === original;
      copy.disabled = !draft.text.trim();
    }

    function renderFields() {
      let offset = 0;
      for (const field of draft.fields) {
        body.append(draft.text.slice(offset, field.start));
        const slot = document.createElement('span');
        slot.className = 'slot';
        const input = document.createElement('textarea');
        input.rows = 1;
        input.placeholder = field.label;
        input.setAttribute('aria-label', field.label);
        input.value = fieldValue(draft, field);
        slot.dataset.content = input.value || input.placeholder;
        input.addEventListener('input', () => {
          slot.dataset.content = input.value || input.placeholder;
          replaceField(draft, field, input.value);
          updateControls();
        });
        slot.append(input);
        body.append(slot);
        offset = field.end;
      }
      body.append(draft.text.slice(offset));
    }

    function render() {
      body.replaceChildren();
      toggle.setAttribute('aria-pressed', String(draft.full));
      toggle.querySelector('span').textContent = draft.full ? 'Вернуться к полям' : 'Редактировать весь текст';
      if (draft.full) {
        const input = document.createElement('textarea');
        input.className = 'full-text';
        input.setAttribute('aria-label', 'Текст промпта');
        input.value = draft.text;
        input.addEventListener('input', () => {
          editText(draft, input.value);
          updateControls();
        });
        body.append(input);
      } else {
        renderFields();
      }
      updateControls();
    }

    toggle.addEventListener('click', () => {
      if (draft.full) {
        // Recognize new placeholders, preserving previously filled values, including pasted brackets.
        const filled = draft.fields.filter(field => {
          const value = fieldValue(draft, field);
          return value && !/^\[[^\]]+\]$/.test(value);
        });
        const placeholders = findFields(draft.text).filter(field =>
          !filled.some(item => field.start < item.end && field.end > item.start)
        );
        draft.fields = [...filled, ...placeholders].sort((a, b) => a.start - b.start);
        if (!draft.fields.length) {
          progress.textContent = 'Чтобы вернуться к полям, добавьте в текст [тема] или другое поле.';
          return;
        }
      }
      draft.full = !draft.full;
      announce('');
      render();
      body.querySelector('textarea').focus({ preventScroll: true });
    });

    reset.addEventListener('click', () => {
      if (!window.confirm('Сбросить все правки в этом промпте?')) return;
      drafts.delete(key);
      open(key, original);
      announce('Шаблон восстановлен.');
    });

    copy.addEventListener('click', async () => {
      const current = draft;
      try {
        await copyToClipboard(draft.text);
        if (draft === current) announce('Промпт скопирован.');
      } catch {
        if (draft !== current) return;
        draft.full = true;
        render();
        body.querySelector('textarea').select();
        announce('Скопируйте выделенный текст вручную.');
      }
    });

    function open(id, text) {
      key = id;
      original = text;
      if (!drafts.has(key)) drafts.set(key, newDraft(text));
      draft = drafts.get(key);
      announce('');
      render();
    }

    return { open };
  }

  const renderExampleBlocks = (container, blocks) => {
    if (!container) return;
    container.textContent = '';
    const items = Array.isArray(blocks) ? blocks : [blocks];
    items.forEach((block) => {
      if (typeof block === 'string') {
        const p = document.createElement('p');
        p.textContent = block;
        container.appendChild(p);
      } else if (block && (block.ul || block.ol)) {
        const list = document.createElement(block.ol ? 'ol' : 'ul');
        const rows = block.ol || block.ul;
        rows.forEach((entry) => {
          const li = document.createElement('li');
          if (Array.isArray(entry)) {
            const strong = document.createElement('strong');
            strong.textContent = entry[0];
            li.appendChild(strong);
            li.appendChild(document.createTextNode(entry[1]));
          } else {
            li.textContent = entry;
          }
          list.appendChild(li);
        });
        container.appendChild(list);
      }
    });
  };

  const catalog = document.getElementById('catalog');
  const panel = document.getElementById('catalog-panel');
  const list = document.getElementById('subprompt-list');
  const detail = document.getElementById('prompt-detail');
  const chapterTabs = [...document.querySelectorAll('.chapter-tab')];
  const filters = document.querySelectorAll('[data-filter]');
  const modes = document.querySelectorAll('[data-voice-mode]');
  const guideText = document.getElementById('guide-original').textContent.trim();
  const guide = createEditor(document.getElementById('guide-editor'), 'Скопировать путеводитель');
  const editor = createEditor(document.getElementById('catalog-editor'), 'Скопировать промпт');
  const compact = matchMedia('(max-width: 48rem)');
  const share = detail.querySelector('.share-btn');
  const shareStatus = share.querySelector('[role="status"]');
  let shareTimer;
  let active = PROMPTS[0];
  let filter = 'all';
  let voiceMode = 'voice';
  let expanded = false;

  function promptId() {
    return active.hasVoiceModes ? active.id + '-' + voiceMode : active.id;
  }

  function promptHash() {
    return '#prompt-' + promptId();
  }

  function updateAddress() {
    const hash = compact.matches && !expanded ? '#chapter-' + active.chapter : promptHash();
    history.replaceState(null, '', hash);
  }

  function showDetail() {
    shareStatus.textContent = '';
    detail.querySelector('#detail-title').textContent = active.title;
    detail.querySelector('#detail-materials').textContent = active.materialsLabel;
    detail.querySelector('.mode-switch').hidden = !active.hasVoiceModes;
    for (const button of modes) {
      button.setAttribute('aria-pressed', String(button.dataset.voiceMode === voiceMode));
    }
    const content = active.hasVoiceModes ? active.variants[voiceMode] : active;
    editor.open(promptId(), content.prompt);
    detail.querySelector('details').open = false;
    renderExampleBlocks(detail.querySelector('#detail-example-text'), content.example);
  }

  // Reuse the same editor inside the selected row on narrow screens.
  function positionDetail() {
    const mobile = compact.matches;
    detail.hidden = mobile && !expanded;
    for (const button of list.querySelectorAll('.subprompt-btn')) {
      const current = button.dataset.promptId === active.id;
      const selected = current && !detail.hidden;
      button.classList.toggle('is-active', selected);
      button.removeAttribute(mobile ? 'aria-pressed' : 'aria-expanded');
      button.setAttribute(mobile ? 'aria-expanded' : 'aria-pressed', String(selected));
      if (current && mobile && selected) button.after(detail);
    }
    if (!mobile || !expanded) panel.append(detail);
  }

  function promptButton(item) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'subprompt-btn';
    button.dataset.promptId = item.id;
    button.setAttribute('aria-controls', detail.id);
    const code = document.createElement('span');
    code.className = 'num';
    code.textContent = item.id;
    const name = document.createElement('span');
    name.textContent = item.title.replace(/^\d+\.\d+\s*/, '');
    if (item.tags.length) {
      const tags = document.createElement('span');
      tags.className = 'subprompt-tags';
      tags.textContent = item.tags.map(tag => TAG_LABELS[tag]).join(', ');
      name.append(tags);
    }
    button.append(code, name);
    button.addEventListener('click', () => {
      expanded = !compact.matches || active !== item || !expanded;
      if (active !== item) {
        active = item;
        showDetail();
      }
      positionDetail();
      updateAddress();
      if (compact.matches && expanded) button.scrollIntoView({ block: 'start' });
    });
    return button;
  }

  function renderCatalog() {
    const chapter = PROMPTS.filter(item => item.chapter === active.chapter);
    for (const tab of chapterTabs) {
      const selected = tab.dataset.chapter === active.chapter;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected) panel.setAttribute('aria-labelledby', tab.id);
    }

    const available = tag => tag === 'all' || chapter.some(item => item.tags.includes(tag));
    if (!available(filter)) filter = 'all';
    for (const button of filters) {
      button.disabled = !available(button.dataset.filter);
      button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    }
    const items = chapter.filter(item => filter === 'all' || item.tags.includes(filter));
    if (!items.includes(active)) active = items[0];
    list.replaceChildren(...items.map(promptButton));
    positionDetail();
    showDetail();
  }

  chapterTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      if (active.chapter === tab.dataset.chapter) return;
      active = PROMPTS.find(item => item.chapter === tab.dataset.chapter);
      expanded = !compact.matches;
      renderCatalog();
      updateAddress();
    });
    tab.addEventListener('keydown', event => {
      const count = chapterTabs.length;
      const targets = {
        ArrowRight: (index + 1) % count,
        ArrowLeft: (index + count - 1) % count,
        Home: 0,
        End: count - 1
      };
      const target = chapterTabs[targets[event.key]];
      if (!target) return;
      event.preventDefault();
      target.click();
      target.focus();
    });
  });

  for (const button of filters) {
    button.addEventListener('click', () => {
      filter = button.dataset.filter;
      expanded = !compact.matches;
      renderCatalog();
      if (compact.matches && list.children.length === 1) {
        expanded = true;
        positionDetail();
      }
      updateAddress();
    });
  }

  for (const button of modes) {
    button.addEventListener('click', () => {
      voiceMode = button.dataset.voiceMode;
      showDetail();
      updateAddress();
    });
  }

  share.addEventListener('click', async () => {
    const url = new URL(promptHash(), location.href).href;
    try {
      await copyToClipboard(url);
      shareStatus.textContent = 'Ссылка скопирована';
      clearTimeout(shareTimer);
      shareTimer = setTimeout(() => { shareStatus.textContent = ''; }, 2500);
    } catch {
      window.prompt('Скопируйте ссылку на шаблон', url);
    }
  });

  function followHash() {
    const chapterMatch = location.hash.match(/^#chapter-(\d+)$/);
    const promptMatch = location.hash.match(/^#prompt-(\d+\.\d+)(?:-(voice|silent))?$/);
    if (!chapterMatch && !promptMatch) return;
    const item = PROMPTS.find(entry => chapterMatch
      ? entry.chapter === chapterMatch[1]
      : entry.id === promptMatch[1]);
    if (!item) return;
    active = item;
    voiceMode = promptMatch?.[2] || 'voice';
    expanded = Boolean(promptMatch);
    filter = 'all';
    renderCatalog();
    const target = compact.matches && expanded ? list.querySelector('.is-active') : catalog;
    target.scrollIntoView({ block: 'start' });
  }

  // Same-hash links do not fire hashchange, including a second jump from the index.
  document.querySelectorAll('[data-chapter-jump], .example-link').forEach(link => {
    link.addEventListener('click', () => {
      if (link.hash === location.hash) followHash();
    });
  });
  compact.addEventListener('change', positionDetail);
  window.addEventListener('hashchange', followHash);

  const menu = document.querySelector('.menu-btn');
  const navigation = document.getElementById('navigation');
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  }
  menu.addEventListener('click', event => {
    const open = menu.getAttribute('aria-expanded') === 'false';
    setMenu(open);
    if (open && event.detail === 0) navigation.querySelector('a').focus();
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!navigation.contains(event.target) && !menu.contains(event.target)) setMenu(false);
  });

  function buildPrintCatalog() {
    const print = document.getElementById('print-catalog');
    for (const link of document.querySelectorAll('[data-chapter-jump]')) {
      const chapter = document.createElement('section');
      chapter.id = link.hash.slice(1);
      const heading = document.createElement('h2');
      heading.textContent = link.querySelector('.sheet-code').textContent + '  ' + link.querySelector('.sheet-name').textContent;
      chapter.append(heading);
      for (const item of PROMPTS.filter(entry => entry.chapter === link.dataset.chapterJump)) {
        const card = document.createElement('article');
        const title = document.createElement('h3');
        title.textContent = item.title;
        const materials = document.createElement('p');
        materials.className = 'detail-materials';
        materials.textContent = item.materialsLabel;
        card.append(title, materials);
        if (item.hasVoiceModes) {
          for (const button of modes) {
            const label = document.createElement('h4');
            label.textContent = button.textContent;
            const text = document.createElement('p');
            text.textContent = item.variants[button.dataset.voiceMode].prompt;
            card.append(label, text);
          }
        } else {
          const text = document.createElement('p');
          text.textContent = item.prompt;
          card.append(text);
        }
        chapter.append(card);
      }
      print.append(chapter);
    }
  }

  guide.open('guide', guideText.replace(' Если данных', '\n\nЕсли данных'));
  renderCatalog();
  followHash();
  buildPrintCatalog();
  document.querySelectorAll('[data-print-pdf]').forEach(button => {
    button.addEventListener('click', () => {
      setMenu(false);
      window.print();
    });
  });
})();
