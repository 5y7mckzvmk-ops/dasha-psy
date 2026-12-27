(function () {
  "use strict";

  const cfg = window.SITE_CONFIG || {};

  // =========================================================================
  // 1. ДАННЫЕ ИНТЕРАКТИВНЫХ РАЗДЕЛОВ (Компас, Заметки, FAQ)
  // =========================================================================
  const COMPASS_STATES = [
    {
      id: "anxiety",
      chip: "Тревожно и шумно в голове",
      tag: "Тревога и перегруз",
      title: "Когда мысли не выключаются даже ночью",
      validation:
        "Постоянное внутреннее напряжение выматывает сильнее физической работы. Твоя психика сейчас просто пытается тебя защитить — но делает это слишком громко.",
      practice:
        "Оглядись и назови про себя 3 спокойных предмета рядом, 2 звука, которые ты сейчас слышишь, и 1 точку, где тело касается стула или пола. Это мягко возвращает из тревожных сценариев в настоящий момент.",
      session:
        "Отделим реальные задачи от катастрофических фантазий, найдём твои главные триггеры тревоги и соберём личный «набор заземления» на сложные дни.",
      topicPrefill: "Чувствую постоянную тревогу и перегруз мыслями, хочется стать спокойнее."
    },
    {
      id: "burnout",
      chip: "Усталость и выгорание",
      tag: "Истощение и учёба",
      title: "Когда нет сил даже на то, что раньше радовало",
      validation:
        "Если ты заставляешь себя делать простые вещи через силу — это не лень и не слабость. Чаще всего так тело говорит, что ты слишком долго жила в режиме «надо» и «успеть всё».",
      practice:
        "Положи ладонь на грудную клетку, сделай один мягкий выдох длиннее вдоха и спроси себя: «Какую одну самую маленькую вещь я могу НЕ делать сегодня без чувства вины?»",
      session:
        "Разберёмся, куда незаметно утекает энергия, как снизить давление внутреннего критика и выстроить бережный ритм без постоянной гонки.",
      topicPrefill: "Чувствую сильную усталость и выгорание, хочется вернуть силы и спокойный ритм."
    },
    {
      id: "relationships",
      chip: "Сложно в отношениях",
      tag: "Близость и диалог",
      title: "Когда хочется тепла, а получаются обиды или дистанция",
      validation:
        "Отношения — с партнёром, родителями или друзьями — почти всегда задевают самые уязвимые точки. Желание быть услышанным и понятым абсолютно естественно.",
      practice:
        "Попробуй мысленно перевести фразу «ты меня не понимаешь» в «я-сообщение»: «мне сейчас очень важно, чтобы меня просто выслушали без советов». Заметь, как меняется ощущение внутри.",
      session:
        "Бережно посмотрим на повторяющиеся сценарии в общении, разберём твои потребности и потренируемся говорить о них спокойно и честно.",
      topicPrefill: "Есть сложности и недопонимание в отношениях, хочется разобраться в своих чувствах."
    },
    {
      id: "boundaries",
      chip: "Трудно говорить «нет»",
      tag: "Личные границы",
      title: "Когда боишься обидеть других и забываешь про себя",
      validation:
        "Желание быть «удобным» и хорошим для всех часто появляется из страха потерять любовь или одобрение. Но со временем оно превращается в тихую обиду и усталость.",
      practice:
        "В следующий раз перед тем как автоматически согласиться, возьми паузу одной фразой: «Мне нужно немного подумать, я отвечу позже». Это уже первый шаг к границам.",
      session:
        "Научимся замечать момент, когда ты соглашаешься против своей воли, и подберём мягкие, но твёрдые формулировки отказа без чувства вины.",
      topicPrefill: "Трудно отстаивать личные границы и говорить «нет» без чувства вины."
    },
    {
      id: "lost",
      chip: "Не знаю, чего хочу",
      tag: "Поиск себя и перемены",
      title: "Когда вокруг много ожиданий, а свой голос еле слышен",
      validation:
        "Не знать точного плана жизни — особенно в период взросления, учёбы и перемен — это нормально. Чувство растерянности часто предшествует честному знакомству с собой.",
      practice:
        "Вспомни один маленький момент за последний месяц, когда время пролетело незаметно или внутри стало чуть теплее. Что именно там было? В таких мелочах обычно прячутся настоящие ориентиры.",
      session:
        "Отделим чужие ожидания от твоих желаний, исследуем ценности и наметим первые живые, нестрашные шаги в свою сторону.",
      topicPrefill: "Чувствую растерянность, хочется лучше понять себя и куда двигаться дальше."
    }
  ];

  const JOURNAL_ARTICLES = [
    {
      id: "end-of-year",
      tag: "Зима и ресурс",
      readTime: "3 мин чтения",
      title: "Почему в конце года накрывает усталость, а не «праздничное настроение»",
      excerpt:
        "В декабре вокруг столько списков итогов и идеальных картинок, что легко почувствовать себя «недостаточно радостным». Разбираемся, почему это абсолютно нормально.",
      topicPrefill: "Хочется обсудить усталость в конце года и давление «подвести итоги».",
      body: [
        "К концу декабря многие замечают странное противоречие: гирлянды горят, лента полна «итогов года» и грандиозных планов, а внутри хочется просто завернуться в плед и чтобы никто ничего не спрашивал.",
        "С точки зрения психологии в этом нет ничего сломанного. Декабрь объединяет сразу несколько нагрузок: закрытие сессий и дедлайнов, короткий световой день, социальное ожидание радости и невольное сравнение своей реальности с чужими витринами успеха.",
        {
          quote:
            "Праздничное настроение — не обязанность. Иногда самый честный итог года звучит просто: «Я выдержал(а), я здесь, и мне можно отдохнуть»."
        },
        "Если в эти дни нет вдохновения писать 100 целей на новый год — попробуй другое упражнение. Вспомни 3 момента, за которые ты можешь поблагодарить себя именно за бережность: где ты вовремя остановилась, попросила о помощи или не стала себя ругать.",
        "Новый год не требует от тебя «новой идеальной версии». Достаточно войти в него чуть добрее к себе."
      ]
    },
    {
      id: "impostor",
      tag: "Самооценка",
      readTime: "4 мин чтения",
      title: "Синдром самозванца в 18–25: почему кажется, что все всё поняли, кроме меня",
      excerpt:
        "Ощущение, будто у остальных есть секретная инструкция к взрослой жизни, а ты просто случайно оказалась в этой комнате.",
      topicPrefill: "Откликнулась заметка про синдром самозванца и сравнение себя с другими.",
      body: [
        "Почти каждый молодой человек хотя бы раз ловил себя на мысли: «Наверное, мне просто повезло. Скоро все заметят, что я на самом деле ничего не знаю».",
        "Главная ловушка в том, что мы сравниваем своё «закулисье» — сомнения, усталость, страх ошибиться — с чужой «сценой», где видны только результаты и уверенные лица.",
        {
          quote:
            "Сомнения не означают, что ты не на своём месте. Часто они означают, что тебе по-настоящему не всё равно и ты растёшь."
        },
        "Полезно менять внутренний вопрос с «Достаточно ли я идеальна для этого?» на «Чему я могу здесь научиться на текущем этапе?». Новичок и студент имеет полное право не знать всё — именно так рождается настоящий опыт."
      ]
    },
    {
      id: "self-care",
      tag: "Опора на себя",
      readTime: "3 мин чтения",
      title: "Как отличить настоящую заботу о себе от побега от сложных чувств",
      excerpt:
        "Иногда сериал и тёплый чай действительно лечат, а иногда после них становится только тревожнее. В чём тонкая разница?",
      topicPrefill: "Хочется разобраться с привычками отдыха и настоящей заботой о себе.",
      body: [
        "Мы часто слышим: «Просто позаботься о себе». Но на практике легко перепутать восстановление с избеганием — когда мы бесконечно листаем ленту, чтобы не встречаться с тревогой или отложенным разговором.",
        "Простой маркер отличия — состояние через час. После настоящей заботы внутри появляется чуть больше тишины, тепла и ясности. После побега напряжение возвращается с добавкой в виде чувства вины.",
        {
          quote:
            "Забота о себе — это не только мягкий плед, но иногда и честный разговор, вовремя выключенный телефон или шаг к тому, чтобы попросить поддержки."
        },
        "Не нужно ругать себя, если сегодня сил хватило только на «режим энергосбережения». Но если ты замечаешь, что прячешься от какого-то чувства уже неделями — возможно, ему просто нужно безопасное место, где его наконец выслушают."
      ]
    }
  ];

  const FAQ_ITEMS = [
    {
      q: "А ничего, что ты ещё учишься и тебе 18 лет?",
      a: "Это абсолютно честный и важный вопрос. Да, я студентка и не заменяю клинического психолога с 10-летним стажем. При этом у меня есть профильная академическая база, личная терапия, супервизия и искренняя включённость. Многим клиентам 16–25 лет, наоборот, легче открыться человеку, который говорит на одном языке и не смотрит свысока. А если запрос выходит за рамки моей компетенции — я честно об этом скажу."
    },
    {
      q: "Я не могу чётко сформулировать запрос — так можно прийти?",
      a: "Конечно. Большинство людей приходят с ощущением «всё как-то тяжело и непонятно, с чего начать». Тебе не нужно готовить речь или план — мы спокойно разберёмся вместе прямо в процессе разговора."
    },
    {
      q: "Всё, что я расскажу, точно останется конфиденциальным?",
      a: "Да, на 100%. Конфиденциальность — базовое правило психологической этики. Я не обсуждаю личные истории клиентов со знакомыми и не публикую ничего без прямого согласия. Единственное исключение по этическому кодексу — прямая угроза жизни и здоровью."
    },
    {
      q: "Что если я расплачусь, замолчу или мне станет неловко?",
      a: "Слёзы, паузы и растерянность на сессии — это абсолютно нормально, за них не нужно извиняться. Здесь не нужно «держать лицо». Можно помолчать, сделать глоток воды или сказать: «Мне сейчас неловко говорить об этом» — и мы бережно пойдём в твоём темпе."
    },
    {
      q: "Как подготовиться к онлайн-встрече?",
      a: "Достаточно тихого места, где тебя никто не будет слышать, стабильного интернета, наушников и, по желанию, кружки чая или воды. Встречи проходят в Zoom или Telegram — как тебе удобнее."
    }
  ];

  // =========================================================================
  // 2. ПОДСТАНОВКА КОНФИГА ИЗ site-config.js
  // =========================================================================
  function bindText(key, value) {
    if (value === undefined || value === null) return;
    document.querySelectorAll(`[data-bind="${key}"]`).forEach((el) => {
      el.textContent = value;
    });
  }

  function hydrateConfig() {
    const sp = cfg.specialist || {};
    const ny = cfg.newYear || {};
    const hero = cfg.hero || {};
    const about = cfg.about || {};
    const scope = cfg.scope || {};

    if (sp.fullName) {
      document.title = `${sp.fullName} — Бережная психологическая практика`;
    }

    bindText("brandLabel", sp.brandLabel);
    bindText("roleBadge", sp.roleBadge);
    bindText("city", sp.city);
    bindText("ageNote", sp.ageNote);
    bindText("fullName", sp.fullName);
    bindText("university", sp.university);
    bindText("approach", sp.approach);
    bindText("aboutImageCaption", sp.aboutImageCaption);

    bindText("heroTitle1", hero.titleLine1);
    bindText("heroTitleAccent", hero.titleAccent);
    bindText("heroTitle2", hero.titleLine2);
    bindText("heroSubtitle", hero.subtitle);
    bindText("heroPrimaryCta", hero.primaryCta);
    bindText("heroSecondaryCta", hero.secondaryCta);

    bindText("aboutEyebrow", about.eyebrow);
    bindText("aboutTitle", about.title);
    bindText("aboutLead", about.lead);
    bindText("boundaryNote", scope.boundaryNote);

    const heroImg = document.getElementById("hero-image");
    if (heroImg && sp.heroImage) heroImg.src = sp.heroImage;
    const aboutImg = document.getElementById("about-image");
    if (aboutImg && sp.aboutImage) aboutImg.src = sp.aboutImage;

    const seasonalPill = document.getElementById("seasonal-pill");
    if (seasonalPill && ny.seasonalNote) {
      seasonalPill.textContent = `✦ ${ny.seasonalNote}`;
      seasonalPill.hidden = false;
    }

    const footerYear = document.getElementById("footer-year");
    if (footerYear && ny.year) {
      footerYear.textContent = ny.year;
    }

    // Абзацы "Обо мне"
    const aboutParagraphs = document.getElementById("about-paragraphs");
    if (aboutParagraphs && Array.isArray(about.paragraphs)) {
      aboutParagraphs.innerHTML = about.paragraphs
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
    }

    // 4 принципа работы
    const pillarsEl = document.getElementById("about-pillars");
    if (pillarsEl && Array.isArray(about.pillars)) {
      pillarsEl.innerHTML = about.pillars
        .map(
          (item) => `
          <div class="pillar-card">
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.text)}</p>
          </div>`
        )
        .join("");
    }

    // С чем работаю / границы
    const canList = document.getElementById("scope-can-list");
    if (canList && Array.isArray(scope.canHelp)) {
      canList.innerHTML = scope.canHelp.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    }

    const noList = document.getElementById("scope-no-list");
    if (noList && Array.isArray(scope.boundaries)) {
      noList.innerHTML = scope.boundaries.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    }

    // Карточки форматов
    const formatsGrid = document.getElementById("formats-grid");
    if (formatsGrid && Array.isArray(cfg.formats)) {
      formatsGrid.innerHTML = cfg.formats
        .map((f) => {
          const btnClass = f.highlighted ? "btn btn--light btn--lg" : "btn btn--primary btn--lg";
          const optionLabel =
            f.id === "intro"
              ? "Знакомство-созвон (15 мин, бесплатно)"
              : f.id === "single"
              ? "Поддерживающая сессия (50 мин)"
              : "Цикл из 4 встреч";
          return `
            <article class="format-card ${f.highlighted ? "format-card--highlighted" : ""} reveal">
              <span class="format-card__badge">${escapeHtml(f.badge)}</span>
              <h3 class="format-card__title">${escapeHtml(f.title)}</h3>
              <p class="format-card__duration">${escapeHtml(f.duration)}</p>
              <div class="format-card__price-wrap">
                <div class="format-card__price">${escapeHtml(f.price)}</div>
                <div class="format-card__price-note">${escapeHtml(f.priceNote)}</div>
              </div>
              <p class="format-card__desc">${escapeHtml(f.description)}</p>
              <ul class="format-card__list">
                ${(f.features || []).map((feat) => `<li>${escapeHtml(feat)}</li>`).join("")}
              </ul>
              <button type="button" class="${btnClass} format-card__cta" data-select-format="${escapeHtml(optionLabel)}">
                ${escapeHtml(f.ctaLabel)}
              </button>
            </article>`;
        })
        .join("");

      formatsGrid.querySelectorAll("[data-select-format]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const formatVal = btn.getAttribute("data-select-format");
          selectBookingFormatAndScroll(formatVal);
        });
      });
    }

    // Соцсети в блоке записи
    const socialWrap = document.getElementById("social-links");
    const contacts = cfg.contacts || {};
    if (socialWrap) {
      const links = [];
      if (contacts.telegramUsername) {
        const cleanUser = contacts.telegramUsername.replace(/^@/, "");
        links.push(
          `<a class="social-pill" href="https://t.me/${encodeURIComponent(cleanUser)}" target="_blank" rel="noopener noreferrer">Telegram · @${escapeHtml(cleanUser)}</a>`
        );
      }
      if (contacts.telegramChannel) {
        links.push(
          `<a class="social-pill" href="${escapeHtml(contacts.telegramChannel)}" target="_blank" rel="noopener noreferrer">Мой ТГ-канал</a>`
        );
      }
      if (contacts.instagramUrl) {
        links.push(
          `<a class="social-pill" href="${escapeHtml(contacts.instagramUrl)}" target="_blank" rel="noopener noreferrer">Instagram</a>`
        );
      }
      if (contacts.email) {
        links.push(
          `<a class="social-pill" href="mailto:${escapeHtml(contacts.email)}">${escapeHtml(contacts.email)}</a>`
        );
      }
      socialWrap.innerHTML = links.join("");
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // =========================================================================
  // 3. НОВОГОДНЯЯ ПОДАРОЧНАЯ ОТКРЫТКА
  // =========================================================================
  function initGiftOverlay() {
    const ny = cfg.newYear || {};
    const overlay = document.getElementById("gift-overlay");
    const enterBtn = document.getElementById("gift-enter-btn");
    const replayBtn = document.getElementById("replay-gift-btn");

    if (!overlay || !enterBtn) return;

    const eyebrow = document.getElementById("gift-eyebrow");
    const title = document.getElementById("gift-title");
    const msg = document.getElementById("gift-message");
    const sig = document.getElementById("gift-signature");
    const btnText = document.getElementById("gift-btn-text");

    if (eyebrow && ny.giftEyebrow) eyebrow.textContent = ny.giftEyebrow;
    if (title && ny.giftTitle) title.textContent = ny.giftTitle;
    if (msg && ny.giftMessage) msg.textContent = ny.giftMessage;
    if (sig && ny.giftSignature) sig.textContent = ny.giftSignature;
    if (btnText && ny.giftButtonText) btnText.textContent = ny.giftButtonText;

    const params = new URLSearchParams(window.location.search);
    const forceGift = params.get("gift") === "1";
    const alreadySeen = sessionStorage.getItem("ny_gift_seen") === "1";

    function openGift() {
      overlay.classList.remove("is-closing");
      overlay.hidden = false;
      document.body.classList.add("no-scroll");
      enterBtn.focus();
    }

    function closeGift() {
      overlay.classList.add("is-closing");
      document.body.classList.remove("no-scroll");
      sessionStorage.setItem("ny_gift_seen", "1");
      window.setTimeout(() => {
        overlay.hidden = true;
        overlay.classList.remove("is-closing");
      }, 620);
    }

    if (forceGift || (ny.showGiftOverlay && !alreadySeen)) {
      openGift();
    }

    if (!ny.showGiftOverlay && !forceGift && replayBtn) {
      replayBtn.hidden = true;
    }

    enterBtn.addEventListener("click", closeGift);
    if (replayBtn) {
      replayBtn.addEventListener("click", openGift);
    }
  }

  // =========================================================================
  // 4. ДЕЛИКАТНЫЙ ЗИМНИЙ СНЕГ (Canvas)
  // =========================================================================
  function initWinterCanvas() {
    const ny = cfg.newYear || {};
    const canvas = document.getElementById("winter-canvas");
    const toggleBtn = document.getElementById("snow-toggle");
    if (!canvas || !ny.winterAtmosphere) {
      if (canvas) canvas.classList.add("is-hidden");
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    if (toggleBtn) toggleBtn.hidden = false;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let flakes = [];
    let isRunning = true;
    let rafId = null;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(48, Math.max(20, Math.floor(width / 32)));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.2 + 0.9,
        speedY: Math.random() * 0.42 + 0.18,
        drift: Math.random() * 0.4 - 0.2,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() > 0.65,
        alpha: Math.random() * 0.35 + 0.18
      }));
    }

    function draw() {
      if (!isRunning) return;
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.y += f.speedY;
        f.phase += 0.008;
        f.x += Math.sin(f.phase) * 0.3 + f.drift;

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.warm
          ? `rgba(198, 139, 83, ${f.alpha})`
          : `rgba(145, 165, 152, ${f.alpha * 0.85})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        isRunning = !isRunning;
        canvas.classList.toggle("is-hidden", !isRunning);
        toggleBtn.classList.toggle("is-muted", !isRunning);
        if (isRunning) {
          draw();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
        }
      });
    }
  }

  // =========================================================================
  // 5. ИНТЕРАКТИВНЫЙ КОМПАС СОСТОЯНИЯ
  // =========================================================================
  function initCompass() {
    const chipsWrap = document.getElementById("compass-chips");
    const panel = document.getElementById("compass-panel");
    const tagEl = document.getElementById("compass-tag");
    const titleEl = document.getElementById("compass-title");
    const valEl = document.getElementById("compass-validation");
    const pracEl = document.getElementById("compass-practice");
    const sessEl = document.getElementById("compass-session");
    const bookBtn = document.getElementById("compass-book-btn");

    if (!chipsWrap || !panel) return;

    let activeState = COMPASS_STATES[0];

    function renderState(state, animate) {
      activeState = state;
      const update = () => {
        tagEl.textContent = state.tag;
        titleEl.textContent = state.title;
        valEl.textContent = state.validation;
        pracEl.textContent = state.practice;
        sessEl.textContent = state.session;
      };

      if (animate) {
        panel.classList.add("is-switching");
        window.setTimeout(() => {
          update();
          panel.classList.remove("is-switching");
        }, 160);
      } else {
        update();
      }

      chipsWrap.querySelectorAll(".compass-chip").forEach((btn) => {
        const isCurrent = btn.dataset.stateId === state.id;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-selected", String(isCurrent));
      });
    }

    chipsWrap.innerHTML = COMPASS_STATES.map(
      (s, i) => `
      <button
        type="button"
        class="compass-chip ${i === 0 ? "is-active" : ""}"
        role="tab"
        aria-selected="${i === 0}"
        data-state-id="${s.id}"
      >${escapeHtml(s.chip)}</button>`
    ).join("");

    chipsWrap.querySelectorAll(".compass-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = COMPASS_STATES.find((s) => s.id === btn.dataset.stateId);
        if (found && found.id !== activeState.id) {
          renderState(found, true);
        }
      });
    });

    if (bookBtn) {
      bookBtn.addEventListener("click", () => {
        prefillBookingAndScroll(activeState.topicPrefill);
      });
    }

    renderState(COMPASS_STATES[0], false);
  }

  // =========================================================================
  // 6. ДЫХАТЕЛЬНАЯ ПРАКТИКА 4-4-6 («МИНУТА ТИШИНЫ»)
  // =========================================================================
  function initBreathing() {
    const toggleBtn = document.getElementById("breath-toggle");
    const orb = document.getElementById("breath-orb");
    const phaseLabel = document.getElementById("breath-phase-label");
    const countEl = document.getElementById("breath-count");
    const cyclesEl = document.getElementById("breath-cycles");
    const noteEl = document.getElementById("breath-note");

    if (!toggleBtn || !orb) return;

    const PHASES = [
      { key: "inhale", label: "Вдох", seconds: 4, note: "Медленный спокойный вдох через нос..." },
      { key: "hold", label: "Пауза", seconds: 4, note: "Мягко задержи дыхание, не напрягая плечи..." },
      { key: "exhale", label: "Выдох", seconds: 6, note: "Длинный тёплый выдох, отпуская напряжение..." }
    ];
    const TOTAL_CYCLES = 3;

    let running = false;
    let phaseIndex = 0;
    let secondsLeft = 0;
    let completedCycles = 0;
    let timerId = null;

    function resetUI(finished) {
      running = false;
      window.clearInterval(timerId);
      orb.dataset.phase = "idle";
      toggleBtn.textContent = finished ? "Повторить ещё раз" : "Начать практику";
      phaseLabel.textContent = finished ? "Стало тише?" : "Готово";
      countEl.textContent = finished ? "3 из 3" : "4 · 4 · 6";
      if (finished) {
        noteEl.textContent =
          "Отлично. Прислушайся к телу на пару секунд — вот так мягко работает забота о себе.";
      } else {
        noteEl.textContent = "Сядь удобно, опусти плечи и просто следуй за светом круга.";
      }
    }

    function applyPhase() {
      const p = PHASES[phaseIndex];
      secondsLeft = p.seconds;
      orb.dataset.phase = p.key;
      phaseLabel.textContent = p.label;
      countEl.textContent = String(secondsLeft);
      noteEl.textContent = p.note;
    }

    function tick() {
      secondsLeft -= 1;
      if (secondsLeft > 0) {
        countEl.textContent = String(secondsLeft);
        return;
      }

      phaseIndex += 1;
      if (phaseIndex >= PHASES.length) {
        phaseIndex = 0;
        completedCycles += 1;
        cyclesEl.textContent = `${completedCycles} из ${TOTAL_CYCLES} циклов`;
        if (completedCycles >= TOTAL_CYCLES) {
          resetUI(true);
          return;
        }
      }
      applyPhase();
    }

    toggleBtn.addEventListener("click", () => {
      if (running) {
        resetUI(false);
        return;
      }
      running = true;
      phaseIndex = 0;
      completedCycles = 0;
      cyclesEl.textContent = `0 из ${TOTAL_CYCLES} циклов`;
      toggleBtn.textContent = "Остановить";
      applyPhase();
      timerId = window.setInterval(tick, 1000);
    });
  }

  // =========================================================================
  // 7. ЗАМЕТКИ И МОДАЛЬНОЕ ОКНО ЧТЕНИЯ
  // =========================================================================
  function initJournal() {
    const grid = document.getElementById("journal-grid");
    const modal = document.getElementById("article-modal");
    const modalTag = document.getElementById("modal-tag");
    const modalTime = document.getElementById("modal-readtime");
    const modalTitle = document.getElementById("modal-title");
    const modalBody = document.getElementById("modal-body");
    const modalBookBtn = document.getElementById("modal-book-btn");

    if (!grid || !modal) return;

    let currentArticle = null;

    grid.innerHTML = JOURNAL_ARTICLES.map(
      (a) => `
      <article class="journal-card reveal">
        <div class="journal-card__meta">
          <span class="journal-card__tag">${escapeHtml(a.tag)}</span>
          <span>${escapeHtml(a.readTime)}</span>
        </div>
        <h3 class="journal-card__title">${escapeHtml(a.title)}</h3>
        <p class="journal-card__excerpt">${escapeHtml(a.excerpt)}</p>
        <button type="button" class="journal-card__btn" data-article-id="${a.id}">
          Читать заметку <span aria-hidden="true">→</span>
        </button>
      </article>`
    ).join("");

    function openArticle(article) {
      currentArticle = article;
      modalTag.textContent = article.tag;
      modalTime.textContent = article.readTime;
      modalTitle.textContent = article.title;
      modalBody.innerHTML = article.body
        .map((block) =>
          typeof block === "string"
            ? `<p>${escapeHtml(block)}</p>`
            : `<blockquote>${escapeHtml(block.quote)}</blockquote>`
        )
        .join("");

      modal.hidden = false;
      document.body.classList.add("no-scroll");
    }

    function closeArticle() {
      modal.hidden = true;
      document.body.classList.remove("no-scroll");
    }

    grid.querySelectorAll("[data-article-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = JOURNAL_ARTICLES.find((a) => a.id === btn.dataset.articleId);
        if (found) openArticle(found);
      });
    });

    modal.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeArticle);
    });

    if (modalBookBtn) {
      modalBookBtn.addEventListener("click", () => {
        const prefill = currentArticle ? currentArticle.topicPrefill : "";
        closeArticle();
        prefillBookingAndScroll(prefill);
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeArticle();
    });
  }

  // =========================================================================
  // 8. FAQ АККОРДЕОН
  // =========================================================================
  function initFaq() {
    const list = document.getElementById("faq-list");
    if (!list) return;

    list.innerHTML = FAQ_ITEMS.map(
      (item, idx) => `
      <div class="faq-item ${idx === 0 ? "is-open" : ""}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
          <span>${escapeHtml(item.q)}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-answer">
          <div class="faq-answer__inner">
            <p>${escapeHtml(item.a)}</p>
          </div>
        </div>
      </div>`
    ).join("");

    list.querySelectorAll(".faq-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".faq-item");
        const isOpen = item.classList.contains("is-open");

        list.querySelectorAll(".faq-item").forEach((other) => {
          other.classList.remove("is-open");
          const otherBtn = other.querySelector(".faq-trigger");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });

        if (!isOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  // =========================================================================
  // 9. УМНАЯ ЗАПИСЬ В TELEGRAM + КОПИРОВАНИЕ
  // =========================================================================
  function buildBookingMessage() {
    const firstName = (cfg.specialist && cfg.specialist.firstName) || "привет";
    const name = (document.getElementById("client-name")?.value || "").trim();
    const format = document.getElementById("session-format")?.value || "Знакомство-созвон";
    const topic = (document.getElementById("session-topic")?.value || "").trim();
    const time = (document.getElementById("session-time")?.value || "").trim();

    const lines = [];
    lines.push(`Привет, ${firstName}! Хочу записаться к тебе на встречу.`);
    if (name) lines.push(`Меня зовут: ${name}`);
    lines.push(`Формат: ${format}`);
    if (topic) lines.push(`О чём хочется поговорить: ${topic}`);
    if (time) lines.push(`Удобное время: ${time}`);
    lines.push("Подскажи, пожалуйста, какие окошки свободны?");
    return lines.join("\n");
  }

  function updateMessagePreview() {
    const preview = document.getElementById("message-preview-text");
    if (preview) {
      preview.textContent = buildBookingMessage();
    }
  }

  function prefillBookingAndScroll(topicText) {
    const topicInput = document.getElementById("session-topic");
    if (topicInput && topicText) {
      topicInput.value = topicText;
      updateMessagePreview();
    }
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }
    window.setTimeout(() => {
      document.getElementById("client-name")?.focus({ preventScroll: true });
    }, 550);
  }

  function selectBookingFormatAndScroll(formatValue) {
    const formatSelect = document.getElementById("session-format");
    if (formatSelect && formatValue) {
      formatSelect.value = formatValue;
      updateMessagePreview();
    }
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  function initBooking() {
    const form = document.getElementById("booking-form");
    const copyBtn = document.getElementById("copy-message-btn");
    const feedback = document.getElementById("booking-feedback");
    if (!form) return;

    ["client-name", "session-format", "session-topic", "session-time"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", updateMessagePreview);
        el.addEventListener("change", updateMessagePreview);
      }
    });

    updateMessagePreview();

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const message = buildBookingMessage();
      const rawUser = (cfg.contacts && cfg.contacts.telegramUsername) || "";
      const cleanUser = rawUser.replace(/^@/, "").trim();

      if (!cleanUser || cleanUser === "your_telegram_here") {
        copyToClipboard(message);
        feedback.textContent =
          "Текст заявки скопирован! (Укажи реальный telegramUsername в site-config.js, чтобы кнопка открывала чат напрямую.)";
        return;
      }

      const tgUrl = `https://t.me/${encodeURIComponent(cleanUser)}?text=${encodeURIComponent(message)}`;
      window.open(tgUrl, "_blank", "noopener,noreferrer");
      feedback.textContent = "Открываю Telegram с готовым текстом сообщения...";
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const message = buildBookingMessage();
        copyToClipboard(message);
        feedback.textContent = "Текст заявки скопирован — можно просто вставить его в любой мессенджер.";
      });
    }
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {
      // ignore
    }
    document.body.removeChild(ta);
  }

  // =========================================================================
  // 10. НАВИГАЦИЯ И ПЛАВНОЕ ПОЯВЛЕНИЕ ПРИ СКРОЛЛЕ
  // =========================================================================
  function initHeaderAndReveals() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");

    window.addEventListener(
      "scroll",
      () => {
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 18);
      },
      { passive: true }
    );

    if (menuToggle && mobileNav) {
      menuToggle.addEventListener("click", () => {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!expanded));
        mobileNav.hidden = expanded;
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          menuToggle.setAttribute("aria-expanded", "false");
          mobileNav.hidden = true;
        });
      });
    }

    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // =========================================================================
  // ЗАПУСК
  // =========================================================================
  hydrateConfig();
  initGiftOverlay();
  initWinterCanvas();
  initCompass();
  initBreathing();
  initJournal();
  initFaq();
  initBooking();
  initHeaderAndReveals();
})();
