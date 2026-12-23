(() => {
  "use strict";

  const chapters = [
    {
      id: "prologue",
      tocLabel: "序章",
      title: "一张身份证，两页活页",
      navTitle: "一张身份证，两页活页",
      spread: "prologue",
      page: 5,
      img: "assets/ch-00.jpg",
      section: "",
      paragraphs: [
        "我们习惯把猫的“身份证”理解成品种：英短、布偶、缅因、暹罗。品种当然重要，它告诉我们这只猫大概从哪里来、被毛和体型是什么类型、有哪些健康筛查值得留意。但品种不是全部。真正和一只猫生活过的人会发现，决定“它像不像它”的，往往是另一堆更细的东西：它几点起床，爱不爱说话，喜欢被摸哪里，害怕什么，怎么讨食，怎么躲人，怎么表达不舒服。",
        "所以这本书把“身份证”做成两页。"
      ]
    },
    {
      id: "chapter-1",
      tocLabel: "第一章",
      title: "身份与品种",
      navTitle: "身份与品种",
      spread: "chapter1",
      page: 7,
      img: "assets/ch-01.jpg",
      section: "品种怎么读",
      paragraphs: [
        "所有家猫都是同一个物种。学名 Felis catus；品种是同一物种下，由人工选育和注册体系定义的亚群体，不是不同物种 [S42][B1][B2]。",
        "读品种，先分清三件事。第一是品种：英短、布偶、缅因、暹罗，是经过选育、被注册体系认可的群体。第二是花色：橘、三花、奶牛、狸花、重点色、银渐层，是毛色和图案。第三是家猫或地方猫：Domestic Shorthair、Domestic Longhair 是统称，不是“没有品种就不配叫猫”。"
      ]
    },
    {
      id: "chapter-2",
      tocLabel: "第二章",
      title: "猫的习性",
      navTitle: "猫的习性",
      page: 27,
      img: "assets/ch-02.jpg",
      section: "猫的感官",
      paragraphs: [
        "猫认识世界的方式和人不一样。人的嗅觉上皮大约有 500 万个，猫约为人的 5 倍；猫的味蕾约 470 个，人约 9000 个；猫的夜视能力优于人，但不是在完全黑暗里也能看见；猫能看见颜色，但颜色分辨和细节不如人；胡须是重要的触觉器官，能感知空气流动和物体表面 [S29][S30][S31]。",
        "这些差异，解释了很多日常里的“怪”。猫先闻再吃、先闻再靠近，不是不饿，是在确认“这是什么”。猫对某些食物闻一下就走，可能不是挑食，而是气味或质地不合。猫的胡须不要剪，胡须根部很敏感，剪掉会让它失去一部分空间判断 [S31]。猫对气味的依赖也很强：熟悉的气味让环境“安全”，陌生气味会让它躲。新猫砂、新家具、新清洁剂、陌生人的气味，都可能让猫先观察、再靠近。"
      ]
    },
    {
      id: "chapter-3",
      tocLabel: "第三章",
      title: "猫的爱好与偏好",
      navTitle: "猫的爱好与偏好",
      page: 35,
      img: "assets/ch-03.jpg",
      section: "",
      paragraphs: [
        "“猫喜欢什么”不是一句“猫都爱纸箱”。偏好是可以观察的选择：它靠近什么、使用什么、停留多久、什么时候离开。它不是“猫应该喜欢什么”，而是“这只猫愿意为什么停下”。",
        "看一只猫的偏好，先看四个动作。",
        "靠近：猫主动走向某个玩具、某个人、某个位置。使用：猫真的玩、真的抓、真的睡，而不是只是路过。停留：猫愿意待多久；是几秒钟，还是十分钟。离开：猫什么时候走开，走开前发生了什么。如果猫在你摸它时突然走开，可能不是“不爱你”，而是“够了”。"
      ]
    },
    {
      id: "chapter-4",
      tocLabel: "第四章",
      title: "教养——让它学会生活",
      navTitle: "教养",
      page: 40,
      img: "assets/ch-04.jpg",
      section: "",
      paragraphs: [
        "教养不是“驯服”，是社会化、环境、正向训练和边界。它不是把猫训练成狗，也不是让猫“听话”；而是让它知道：这个世界大体可预测，人有好吃的东西，也有不可以做的事；它可以靠近，也可以退开。",
        "幼猫的社会化敏感期大约在 2—9 周，部分资料写到 9—10 周 [S1][S2]。这一阶段与人和环境的正向经历，会影响之后对陌生人的恐惧程度。AAHA/AAFP 指南建议幼猫每天有质量的正向人际互动，参考量是 30—60 分钟/天，并强调“经历的质量”比“见得多”重要 [S1]。"
      ]
    },
    {
      id: "chapter-5",
      tocLabel: "第五章",
      title: "情绪——它怎么告诉你",
      navTitle: "情绪",
      page: 50,
      img: "assets/ch-05.jpg",
      section: "",
      paragraphs: [
        "猫没有人的表情，但它有非常丰富的身体语言。看猫的情绪，不能只看一个耳朵、一个尾巴，要看整个身体、当时的情境、前后的变化。",
        "放松的猫：耳朵自然，眼睛半闭，尾巴放松，身体不僵。警觉的猫：耳朵朝前，眼睛睁大，身体前倾。恐惧的猫：身体压低，耳朵后压，尾巴夹，胡须后收，可能躲藏。防御或攻击的猫：弓背、炸毛、耳朵压平、尾巴甩打、低吼或哈气。过度刺激的猫：皮肤抽动、尾巴拍打、头转向手、呼噜停止、想走 [S19][S16][S39]。"
      ]
    },
    {
      id: "chapter-6",
      tocLabel: "第六章",
      title: "相处——怎么跟它一起住",
      navTitle: "相处",
      page: 58,
      img: "assets/ch-06.jpg",
      section: "同意式相处",
      paragraphs: [
        "猫友好互动的核心，是让猫有选择和控制权；猫的“不动”“不配合”也可能是保护性情绪，而不是“故意作对” [S16]。",
        "问候时，手背或食指伸向猫，让它先闻。猫后退、转头，就是不互动；不追、不抱、不强行摸。让猫先靠近，而不是人先伸手。这个顺序很重要：人先伸手，是“我要摸你”；猫先靠近，是“我愿意”。"
      ]
    },
    {
      id: "chapter-7",
      tocLabel: "第七章",
      title: "喂养——怎么吃、什么时候吃、在哪吃",
      navTitle: "喂养",
      page: 66,
      img: "assets/ch-07.jpg",
      section: "",
      paragraphs: [
        "猫是专性食肉动物，需要动物组织提供的营养，如牛磺酸、精氨酸、花生四烯酸、维生素 A 和 D [S20]。这不是“只吃肉就行”，也不是“人类素食、狗粮可以替代”。猫粮要“完整均衡”；自制餐需要兽医或营养师配方。",
        "猫习惯少量多次；AAFP 共识建议频繁小餐、适当益智喂食器、食物放不同位置，并让每只猫有安全、分开的进食地点 [S9][S10]。多猫家庭不要“并排一碗，抢着吃”。"
      ]
    },
    {
      id: "chapter-8",
      tocLabel: "第八章",
      title: "我的猫的身份证",
      navTitle: "猫猫的身份证",
      page: 74,
      img: "assets/ch-08.jpg",
      section: "身份证怎么写",
      paragraphs: [
        "基本信息页：名字、年龄、性别、品种、花色、来源、体重、健康筛查记录。品种是重要一栏，但不是全部。",
        "活页：习性（睡哪、几点活跃、躲哪、磨爪）、爱好（玩具、抓板、摸法、食物、水）、教养（会什么、怕什么、怎么训练）、情绪（怎么表达放松、害怕、疼痛）、相处（谁可以摸、怎么抱、多猫关系）、喂养（吃什么、餐次、BCS、水）。"
      ]
    },
    {
      id: "sources",
      tocLabel: "",
      title: "资料来源",
      navTitle: "资料来源",
      page: 78,
      img: "assets/ch-09.jpg",
      section: "",
      source: true,
      paragraphs: [
        "行为、情绪、教养、相处、喂养、安全",
        "[S1] 2021 AAHA/AAFP Feline Life Stage Guidelines: Behavior and Environmental Needs: Kittens — https://www.aaha.org/resources/2021-aaha-aafp-feline-life-stage-guidelines/behavior-and-environmental-needs-kittens/",
        "[S2] FelineVMA, 2025 Socialization of Feral Kittens — https://catvets.com/resource/2025-socialization-of-feral-kittens/"
      ]
    },
    {
      id: "afterword",
      tocLabel: "",
      title: "后记",
      navTitle: "后记",
      page: 80,
      img: "assets/ch-10.jpg",
      section: "",
      paragraphs: [
        "这本书最初叫“猫咪的身份证”，很容易被理解成一本品种图鉴。但真正和猫生活过以后，你会发现，猫的“身份”很少写在血统证书上。它写在你每天看见的地方：它喜欢睡在哪个柜顶，它听到你开罐头时从哪跑来，它被摸到第几下会走开，它害怕的时候躲进哪个纸箱，它疼的时候是什么样子。",
        "我们把品种放进了“基本信息页”，把习性、爱好、教养、情绪、相处、喂养放进了“活页”。这不是说品种不重要，而是说：品种是它从哪里来，日常是它怎么成为“我家这只猫”。同一品种可以有完全不同的猫；同一只猫，也会因为你的理解方式，慢慢变成另一个样子。"
      ]
    }
  ];

  const SPREADS = {
    prologue: {
      img: "assets/spread-prologue.jpg",
      pageLabel: "第 5 页",
      title: "序章 · 一张身份证，两页活页",
      alt: "《猫咪的身份证》序章跨页排版：手抱猫的插画与序章正文"
    },
    chapter1: {
      img: "assets/spread-chapter1.jpg",
      pageLabel: "第 7 页",
      title: "品种分辨",
      alt: "《猫咪的身份证》第一章跨页排版：品种分辨"
    },
    british: {
      img: "assets/spread-british.jpg",
      pageLabel: "第 8 页",
      title: "英国短毛",
      alt: "《猫咪的身份证》英国短毛品种页跨页排版"
    }
  };

  // 第一章有两页已经排版好的跨页，放进自制的目录里，避免它们失去入口。
  const TOC_SUBITEMS = {
    "chapter-1": [
      { label: "品种怎么读", page: 7, target: "chapter1" },
      { label: "英国短毛", page: 8, target: "british" },
      { label: "缅甸猫", page: "网页", target: "burmese", aria: "缅甸猫，网页内容页" },
      { label: "玩具虎猫", page: "网页", target: "toyger", aria: "玩具虎猫，网页内容页" },
      { label: "巴厘", page: "网页", target: "balinese", aria: "巴厘猫，网页内容页" }
    ]
  };

  const screens = {
    cover: document.getElementById("coverScreen"),
    toc: document.getElementById("tocScreen"),
    chapter: document.getElementById("chapterScreen")
  };
  const bookCover = document.getElementById("bookCover");
  const titleTrigger = document.getElementById("titleTrigger");
  const coverHint = document.getElementById("coverHint");
  const tocGrid = document.getElementById("tocGrid");
  const backToCover = document.getElementById("backToCover");
  const backToToc = document.getElementById("backToToc");
  const chapterScreen = document.getElementById("chapterScreen");
  const chapterPaper = document.getElementById("chapterPaper");
  const burmesePaper = document.getElementById("burmesePaper");
  const burmeseArt = document.getElementById("burmeseArt");
  const toygerPaper = document.getElementById("toygerPaper");
  const toygerArt = document.getElementById("toygerArt");
  const toygerHint = document.getElementById("toygerHint");
  const balinesePaper = document.getElementById("balinesePaper");
  const balineseStage = document.getElementById("balineseStage");
  const balineseMouth = document.getElementById("balineseMouth");
  const spreadPaper = document.getElementById("spreadPaper");
  const spreadImg = document.getElementById("spreadImg");
  const spreadStage = document.getElementById("spreadStage");
  const prologueOverlay = document.getElementById("prologueOverlay");
  const prologuePage = document.getElementById("prologuePage");
  const prologueFold = document.getElementById("prologueFold");
  const prologueGrip = document.getElementById("prologueGrip");
  const prologueHint = document.getElementById("prologueHint");
  const chapterImg = document.getElementById("chapterImg");
  const chapterKicker = document.getElementById("chapterKicker");
  const chapterTitle = document.getElementById("chapterTitle");
  const chapterBody = document.getElementById("chapterBody");
  const chapterPageNo = document.getElementById("chapterPageNo");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let currentView = "cover";
  let titleBusy = false;
  let burmeseTimer = 0;
  let balineseTimer = 0;
  const PROLOGUE_REVEAL_START = 50;
  const PROLOGUE_STRETCH_MAX = 0.25;
  const PROLOGUE_FINISH_AT = 0.6;
  const prologue = {
    dragging: false,
    open: false,
    settling: false,
    progress: 0,
    startX: 0,
    timer: 0
  };

  const BASE_TITLE = "猫咪的身份证 · 互动书页";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatCitations(text) {
    return escapeHtml(text).replace(/\[([SB]\d+)\]/g, '<sup class="cite">[$1]</sup>');
  }

  function showView(name) {
    for (const [key, screen] of Object.entries(screens)) {
      const active = key === name;
      screen.classList.toggle("is-active", active);
      screen.setAttribute("aria-hidden", String(!active));
    }
    currentView = name;
  }

  function buildToc() {
    const left = document.createElement("div");
    const right = document.createElement("div");
    left.className = "toc-col";
    right.className = "toc-col";

    const half = Math.ceil(chapters.length / 2);

    chapters.forEach((chapter, index) => {
      const name = chapter.title;
      const column = index < half ? left : right;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "toc-item" + (chapter.tocLabel ? "" : " toc-item--plain");
      const aria = `${chapter.tocLabel ? chapter.tocLabel + " " : ""}${name}，第 ${chapter.page} 页`;
      button.setAttribute("aria-label", aria);

      const label = chapter.tocLabel
        ? `<span class="toc-label">${escapeHtml(chapter.tocLabel)}</span>`
        : "";
      button.innerHTML =
        `<span class="toc-text">${label}<span class="toc-name">${escapeHtml(name)}</span></span>` +
        `<span class="toc-page">${chapter.page}</span>`;

      button.addEventListener("click", () => openChapter(index));
      column.appendChild(button);

      const subitems = TOC_SUBITEMS[chapter.id];
      if (!subitems) return;
      subitems.forEach((item) => {
        const sub = document.createElement("button");
        sub.type = "button";
        sub.className = "toc-subitem";
        const subAria =
          item.aria ||
          (typeof item.page === "number"
            ? `${item.label}，第 ${item.page} 页`
            : `${item.label}，${item.page}`);
        sub.setAttribute("aria-label", subAria);
        sub.innerHTML =
          `<span class="toc-subname">${escapeHtml(item.label)}</span>` +
          `<span class="toc-subpage">${item.page}</span>`;
        sub.addEventListener("click", () => {
          if (item.target === "burmese") {
            openBurmese();
          } else if (item.target === "toyger") {
            openToyger();
          } else if (item.target === "balinese") {
            openBalinese();
          } else {
            openSpread(item.target);
          }
        });
        column.appendChild(sub);
      });
    });

    tocGrid.append(left, right);
  }

  function openChapter(index) {
    const chapter = chapters[index];
    if (chapter.spread) {
      openSpread(chapter.spread);
      return;
    }

    const kicker = [chapter.tocLabel, chapter.section].filter(Boolean).join(" · ");

    chapterPaper.hidden = false;
    spreadPaper.hidden = true;
    burmesePaper.hidden = true;
    toygerPaper.hidden = true;
    balinesePaper.hidden = true;
    chapterScreen.classList.remove("is-spread");
    chapterKicker.textContent = kicker;
    chapterTitle.textContent = chapter.title;
    chapterPageNo.textContent = `第 ${chapter.page} 页`;
    chapterImg.src = chapter.img;
    chapterImg.alt = `《猫咪的身份证》书中插画（${chapter.title}）`;
    chapterBody.innerHTML = "";

    chapter.paragraphs.forEach((text, i) => {
      const p = document.createElement("p");
      if (chapter.source) {
        p.className = "source-line";
        p.textContent = text;
      } else {
        if (i === 0) p.className = "lead";
        p.innerHTML = formatCitations(text);
      }
      chapterBody.appendChild(p);
    });

    chapterScreen.scrollTop = 0;
    showView("chapter");
    document.title = `${chapter.title} · 猫咪的身份证`;

    // 给读屏一个落点，同时不因为程序聚焦出现多余描边
    chapterTitle.setAttribute("tabindex", "-1");
    requestAnimationFrame(() => chapterTitle.focus({ preventScroll: true }));
  }

  function playBurmesePeek() {
    if (!burmesePaper) return;
    window.clearTimeout(burmeseTimer);
    burmesePaper.classList.remove("is-peeking", "is-resting");
    // Restart the CSS animation from its first frame.
    void burmesePaper.offsetWidth;
    if (reduceMotion.matches) {
      burmesePaper.classList.add("is-resting");
      return;
    }
    burmesePaper.classList.add("is-peeking");
    burmeseTimer = window.setTimeout(() => {
      burmesePaper.classList.remove("is-peeking");
      burmesePaper.classList.add("is-resting");
    }, 1600);
  }

  function whenBurmeseImagesReady() {
    const images = [...burmeseArt.querySelectorAll("img")];
    return Promise.all(
      images.map(
        (img) =>
          new Promise((resolve) => {
            if (img.complete) {
              resolve();
              return;
            }
            img.addEventListener("load", resolve, { once: true });
            img.addEventListener("error", resolve, { once: true });
          })
      )
    );
  }

  function openBurmese() {
    window.clearTimeout(prologue.timer);
    window.clearTimeout(burmeseTimer);
    prologue.dragging = false;
    prologue.open = false;
    prologue.settling = false;
    prologueOverlay.classList.remove("is-dragging", "is-settling");
    prologueOverlay.hidden = true;
    spreadStage.classList.remove("is-prologue");
    spreadImg.classList.remove("spread-img--layered");

    chapterPaper.hidden = true;
    spreadPaper.hidden = true;
    burmesePaper.hidden = false;
    toygerPaper.hidden = true;
    balinesePaper.hidden = true;
    chapterScreen.classList.add("is-spread");
    chapterPageNo.textContent = "网页内容页";
    chapterScreen.scrollTop = 0;
    showView("chapter");
    document.title = "缅甸猫 · 猫咪的身份证";
    // Show the assembled page first, then let the cat settle and peek once
    // the artwork has actually arrived (important on slower connections).
    burmesePaper.classList.remove("is-peeking");
    burmesePaper.classList.add("is-resting");
    whenBurmeseImagesReady().then(() => {
      if (currentView !== "chapter" || burmesePaper.hidden) return;
      window.clearTimeout(burmeseTimer);
      burmeseTimer = window.setTimeout(playBurmesePeek, 250);
    });
  }

  function setToygerClawed(clawed) {
    if (!toygerPaper) return;
    toygerPaper.classList.toggle("is-clawed", clawed);
    toygerArt.setAttribute("aria-pressed", String(clawed));
    const label = clawed
      ? "再点一下，让玩具虎猫收回爪子"
      : "点一下，让玩具虎猫伸出爪子";
    toygerArt.setAttribute("aria-label", label);
    toygerArt.title = clawed ? "再点一下，收回爪子" : "点一下，伸出爪子";
    toygerHint.textContent = clawed ? "再点一下，收回爪子。" : "点一下，伸出爪子。";
  }

  function toggleToygerClaws() {
    if (!toygerPaper || toygerPaper.hidden) return;
    setToygerClawed(!toygerPaper.classList.contains("is-clawed"));
  }

  function openToyger() {
    window.clearTimeout(prologue.timer);
    window.clearTimeout(burmeseTimer);
    prologue.dragging = false;
    prologue.open = false;
    prologue.settling = false;
    prologueOverlay.classList.remove("is-dragging", "is-settling");
    prologueOverlay.hidden = true;
    spreadStage.classList.remove("is-prologue");
    spreadImg.classList.remove("spread-img--layered");

    chapterPaper.hidden = true;
    spreadPaper.hidden = true;
    burmesePaper.hidden = true;
    toygerPaper.hidden = false;
    balinesePaper.hidden = true;
    chapterScreen.classList.add("is-spread");
    chapterPageNo.textContent = "网页内容页";
    chapterScreen.scrollTop = 0;
    showView("chapter");
    document.title = "玩具虎猫 · 猫咪的身份证";
    setToygerClawed(false);
  }

  function playBalineseQuiver() {
    if (!balineseStage || balinesePaper.hidden) return;
    window.clearTimeout(balineseTimer);
    balineseStage.classList.remove("is-quivering");
    void balineseStage.offsetWidth;
    if (reduceMotion.matches) return;
    balineseStage.classList.add("is-quivering");
    balineseTimer = window.setTimeout(() => {
      balineseStage.classList.remove("is-quivering");
    }, 780);
  }

  function openBalinese() {
    window.clearTimeout(prologue.timer);
    window.clearTimeout(burmeseTimer);
    window.clearTimeout(balineseTimer);
    prologue.dragging = false;
    prologue.open = false;
    prologue.settling = false;
    prologueOverlay.classList.remove("is-dragging", "is-settling");
    prologueOverlay.hidden = true;
    spreadStage.classList.remove("is-prologue");
    spreadImg.classList.remove("spread-img--layered");

    chapterPaper.hidden = true;
    spreadPaper.hidden = true;
    burmesePaper.hidden = true;
    toygerPaper.hidden = true;
    balinesePaper.hidden = false;
    balineseStage.classList.remove("is-quivering");
    chapterScreen.classList.add("is-spread");
    chapterPageNo.textContent = "网页内容页";
    chapterScreen.scrollTop = 0;
    showView("chapter");
    document.title = "巴厘 · 猫咪的身份证";
  }

  function openSpread(key) {
    const spread = SPREADS[key];
    if (!spread) return;

    if (key === "prologue") {
      resetPrologue();
    } else {
      window.clearTimeout(prologue.timer);
      prologue.dragging = false;
      prologue.open = false;
      prologue.settling = false;
      prologueOverlay.classList.remove("is-dragging", "is-settling");
      prologueOverlay.hidden = true;
      spreadStage.classList.remove("is-prologue");
      spreadImg.classList.remove("spread-img--layered");
    }

    chapterPaper.hidden = true;
    spreadPaper.hidden = false;
    burmesePaper.hidden = true;
    toygerPaper.hidden = true;
    balinesePaper.hidden = true;
    chapterScreen.classList.add("is-spread");
    spreadImg.src = spread.img;
    spreadImg.alt = spread.alt;
    chapterPageNo.textContent = spread.pageLabel;
    chapterScreen.scrollTop = 0;
    showView("chapter");
    document.title = `${spread.title} · 猫咪的身份证`;
  }

  function applyPrologueProgress(progress, resetCat = false) {
    const p = Math.min(1, Math.max(0, progress));
    const reveal = PROLOGUE_REVEAL_START + (100 - PROLOGUE_REVEAL_START) * p;
    const stretch = resetCat ? 1 : 1 + PROLOGUE_STRETCH_MAX * p;
    prologuePage.style.clipPath = `inset(0 ${100 - reveal}% 0 0)`;
    prologueFold.style.left = `${reveal}%`;
    prologueOverlay.style.setProperty("--prologue-stretch", String(stretch));
  }

  function resetPrologue() {
    window.clearTimeout(prologue.timer);
    prologue.dragging = false;
    prologue.open = false;
    prologue.settling = false;
    prologue.progress = 0;
    prologueOverlay.hidden = false;
    prologueOverlay.classList.remove("is-dragging", "is-settling");
    prologueHint.classList.remove("is-hidden");
    spreadStage.classList.add("is-prologue");
    spreadImg.classList.add("spread-img--layered");
    applyPrologueProgress(0);
  }

  function completePrologue() {
    if (prologue.open) return;
    prologue.open = true;
    prologue.settling = true;
    prologue.dragging = false;
    prologueOverlay.classList.remove("is-dragging");
    prologueOverlay.classList.add("is-settling");
    prologueHint.classList.add("is-hidden");
    applyPrologueProgress(1, true);
    window.clearTimeout(prologue.timer);
    prologue.timer = window.setTimeout(() => {
      prologueOverlay.hidden = true;
      prologueOverlay.classList.remove("is-settling");
      spreadStage.classList.remove("is-prologue");
      spreadImg.classList.remove("spread-img--layered");
      prologue.settling = false;
    }, 620);
  }

  function snapBackPrologue() {
    prologue.dragging = false;
    prologue.settling = true;
    prologue.progress = 0;
    prologueOverlay.classList.remove("is-dragging");
    prologueOverlay.classList.add("is-settling");
    prologueHint.classList.remove("is-hidden");
    applyPrologueProgress(0);
    window.clearTimeout(prologue.timer);
    prologue.timer = window.setTimeout(() => {
      prologue.settling = false;
      prologueOverlay.classList.remove("is-settling");
    }, 620);
  }

  function handleProloguePointerDown(event) {
    if (prologue.open || prologue.dragging || prologue.settling) return;
    if (event.button !== undefined && event.button !== 0) return;
    event.preventDefault();
    prologue.dragging = true;
    prologue.startX = event.clientX;
    prologue.progress = 0;
    prologueOverlay.classList.add("is-dragging");
    prologueHint.classList.add("is-hidden");
    try {
      prologueGrip.setPointerCapture(event.pointerId);
    } catch (_) {
      // Pointer capture is a nicety; drag still works without it.
    }
  }

  function handleProloguePointerMove(event) {
    if (!prologue.dragging) return;
    event.preventDefault();
    const width = spreadStage.getBoundingClientRect().width || 1;
    const needed = Math.max(width * 0.45, 80);
    const progress = Math.min(1, Math.max(0, (event.clientX - prologue.startX) / needed));
    prologue.progress = progress;
    applyPrologueProgress(progress);
  }

  function handleProloguePointerUp(event) {
    if (!prologue.dragging) return;
    prologue.dragging = false;
    try {
      if (prologueGrip.hasPointerCapture(event.pointerId)) {
        prologueGrip.releasePointerCapture(event.pointerId);
      }
    } catch (_) {
      // Ignore ended pointer captures.
    }
    if (event.type === "pointercancel") {
      snapBackPrologue();
    } else if (prologue.progress >= PROLOGUE_FINISH_AT) {
      completePrologue();
    } else {
      snapBackPrologue();
    }
  }

  function showToc(resetScroll = false) {
    showView("toc");
    if (resetScroll) tocScreen.scrollTop = 0;
    document.title = "目录 · 猫咪的身份证";
  }

  function resetTitle() {
    titleTrigger.getAnimations().forEach((animation) => animation.cancel());
    bookCover.querySelectorAll(".title-dust").forEach((node) => node.remove());
    titleTrigger.disabled = false;
    titleTrigger.style.opacity = "";
    coverHint.classList.remove("is-hidden");
    titleBusy = false;
  }

  function spawnDust() {
    const coverRect = bookCover.getBoundingClientRect();
    const titleRect = titleTrigger.getBoundingClientRect();
    const colors = ["#f0b33f", "#f7e9cd", "#dfa02e"];

    for (let i = 0; i < 14; i += 1) {
      const dust = document.createElement("span");
      const width = 5 + Math.random() * 9;
      const height = 5 + Math.random() * 9;
      dust.className = "title-dust";
      dust.style.left = `${titleRect.left - coverRect.left + Math.random() * titleRect.width}px`;
      dust.style.top = `${titleRect.top - coverRect.top + Math.random() * titleRect.height}px`;
      dust.style.width = `${width}px`;
      dust.style.height = `${height}px`;
      dust.style.background = colors[i % colors.length];
      dust.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      bookCover.appendChild(dust);

      const driftX = (Math.random() - 0.5) * 240;
      const dropY = 180 + Math.random() * 440;
      const spin = (Math.random() - 0.5) * 560;
      const animation = dust.animate(
        [
          { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
          { transform: `translate(${driftX}px, ${dropY}px) rotate(${spin}deg)`, opacity: 0 }
        ],
        {
          duration: 900 + Math.random() * 600,
          delay: Math.random() * 180,
          easing: "cubic-bezier(.2,.6,.6,1)",
          fill: "forwards"
        }
      );
      animation.finished.catch(() => {}).then(() => dust.remove());
    }
  }

  function startTitleFall() {
    if (titleBusy) return;
    titleBusy = true;
    coverHint.classList.add("is-hidden");
    titleTrigger.disabled = true;

    if (reduceMotion.matches) {
      const fade = titleTrigger.animate(
        [{ opacity: 1 }, { opacity: 0 }],
        { duration: 220, fill: "forwards" }
      );
      fade.finished
        .catch(() => {})
        .then(() => {
          window.setTimeout(() => {
            showToc(true);
            titleBusy = false;
          }, 420);
        });
      return;
    }

    spawnDust();

    const shake = titleTrigger.animate(
      [
        { transform: "translate(0, 0) rotate(0deg)" },
        { transform: "translate(-3px, 2px) rotate(-1.2deg)" },
        { transform: "translate(4px, -2px) rotate(1.2deg)" },
        { transform: "translate(-4px, 1px) rotate(-1deg)" },
        { transform: "translate(3px, -1px) rotate(.8deg)" },
        { transform: "translate(-2px, 0) rotate(-.4deg)" },
        { transform: "translate(0, 0) rotate(0deg)" }
      ],
      { duration: 450, easing: "ease-in-out" }
    );

    shake.finished
      .catch(() => {})
      .then(() => {
        const fall = titleTrigger.animate(
          [
            { transform: "translate(0, 0) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
            { transform: "translate(-2vw, 2vh) rotate(-2deg) scale(1.01)", opacity: 1, offset: 0.12 },
            { transform: "translate(0, 5vh) rotate(0deg) scale(1)", opacity: 1, offset: 0.26 },
            { transform: "translate(8vw, 112vh) rotate(26deg) scale(.9)", opacity: 1, offset: 0.94 },
            { transform: "translate(9vw, 118vh) rotate(32deg) scale(.88)", opacity: 0, offset: 1 }
          ],
          {
            duration: 920,
            easing: "cubic-bezier(.55,.06,.68,.19)",
            fill: "forwards"
          }
        );
        return fall.finished;
      })
      .catch(() => {})
      .then(() => {
        window.setTimeout(() => {
          showToc(true);
          titleBusy = false;
        }, 620);
      });
  }

  function backToCoverView() {
    resetTitle();
    showView("cover");
    coverScreen.scrollTop = 0;
    document.title = BASE_TITLE;
  }

  function backToTocView() {
    showView("toc");
    document.title = "目录 · 猫咪的身份证";
  }

  const coverScreen = screens.cover;
  const tocScreen = screens.toc;

  buildToc();

  prologueGrip.addEventListener("pointerdown", handleProloguePointerDown);
  window.addEventListener("pointermove", handleProloguePointerMove, { passive: false });
  window.addEventListener("pointerup", handleProloguePointerUp);
  window.addEventListener("pointercancel", handleProloguePointerUp);
  prologueGrip.addEventListener("lostpointercapture", () => {
    if (!prologue.dragging) return;
    prologue.dragging = false;
    if (prologue.progress >= PROLOGUE_FINISH_AT) {
      completePrologue();
    } else {
      snapBackPrologue();
    }
  });
  prologueGrip.addEventListener("click", (event) => {
    // 鼠标点击伴随拖拽松手时 detail 为 1；键盘/读屏的按钮激活 detail 为 0。
    if (event.detail !== 0) return;
    event.preventDefault();
    completePrologue();
  });

  titleTrigger.addEventListener("click", startTitleFall);
  burmeseArt.addEventListener("click", () => {
    window.clearTimeout(burmeseTimer);
    whenBurmeseImagesReady().then(() => {
      if (currentView === "chapter" && !burmesePaper.hidden) playBurmesePeek();
    });
  });
  toygerArt.addEventListener("click", toggleToygerClaws);
  balineseMouth.addEventListener("click", playBalineseQuiver);
  backToCover.addEventListener("click", backToCoverView);
  backToToc.addEventListener("click", backToTocView);

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (currentView === "chapter") {
      event.preventDefault();
      backToTocView();
    } else if (currentView === "toc") {
      event.preventDefault();
      backToCoverView();
    }
  });

  showView("cover");
  document.title = BASE_TITLE;
})();
