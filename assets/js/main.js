(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const I18N = {
    zh: {
      skip: "跳到正文",
      navLabel: "主导航",
      langLabel: "语言",
      navWho: "适合谁",
      navHow: "怎么用",
      navShots: "截图",
      navFeatures: "功能",
      navFaq: "问答",
      navPrivacy: "隐私",
      navContact: "联系",
      shotsLabel: "应用截图",
      shotsTitle: "看看长什么样",
      shotsSub: "就一个主界面——手机、小组件、手表都能看。",
      shot1Cap: "主界面",
      shot2Cap: "主屏幕小组件",
      shot3Cap: "Apple Watch",
      heroMark: "每日恢复报告",
      heroTitle: '今天，你<span class="accent">恢复</span>得怎样？',
      heroLede: "基于睡眠与个人基线，看看身体怎么说。",
      ctaDownload: "立即下载",
      ctaHow: "看看怎么用",
      whoLabel: "适合谁",
      whoTitle: "你也在这里面吗？",
      whoSub: "不需要理由——只要你想知道，今天身体回没回得来。",
      who1Title: "在意睡眠的人",
      who1Body: "醒来先看一眼恢复状态，再决定今天冲还是收。",
      who2Title: "训练与恢复的人",
      who2Body: "高强度过后，用自己的基线判断该不该加码。",
      who3Title: "讨厌复杂报告的人",
      who3Body: "不要一堆图表讲课。只要「恢复较好 / 正常 / 恢复较差」。",
      who4Title: "在乎隐私的人",
      who4Body: "无账号、不上传。健康数据留在你的手机里。",
      stepsLabel: "三步上手",
      stepsTitle: "用起来就这么简单",
      stepsSub: "装上、授权、看一眼——就这些。",
      step1Title: "下载并授权",
      step1Body: "允许读取心率变异性与睡眠。不用注册，打开就能用。",
      step2Title: "睡几天，认识你",
      step2Body: "它会先学习你的节奏。几天后，判断会越来越准。",
      step3Title: "每天看一眼",
      step3Body: "打开 App、小组件，或抬腕看表盘——今日恢复立刻清楚。",
      featLabel: "极简设计",
      featTitle: "简单，但足够清楚",
      featSub: "没有社交、没有打卡逼迫。只帮你回答一件事：今天恢复得怎样。",
      feat1Title: "今日恢复三态",
      feat1Body: "恢复较好、正常、较差。基于昨夜睡眠，一眼读懂，不用翻说明书。",
      feat2Title: "只跟自己比",
      feat2Body: "对照你自己的近期节奏，不是别人的排行榜，也不是空洞分数。",
      feat3Title: "主屏幕一眼看完",
      feat3Body: "大数字一眼看懂，桌面小组件免打开。不用进 App，也能瞄到今日状态。",
      feat4Title: "抬腕也能看",
      feat4Body: "支持 Apple Watch 表盘组件，点击即可看详情。抬腕瞬间，状态尽在掌握。",
      feat5Title: "免费 · 无账号",
      feat5Body: "不登录、无订阅、无广告。装完即用，没有套路。",
      feat6Title: "数据不出手机",
      feat6Body: "本机计算，不上传健康数据。隐私是默认，不是选项。",
      privLabel: "隐私",
      privTitle: "你的身体数据，只属于你",
      privIntro: "EasyHRV 不为广告而生，也不靠卖数据赚钱。",
      priv1: "不要求注册或登录",
      priv2: "健康数据不上传到我们的服务器",
      priv3: "小组件与表盘同样只用本机结果",
      priv4: "无广告，不出售健康数据",
      privLink: "阅读隐私政策 →",
      faqLabel: "问答",
      faqTitle: "你可能想问",
      faqIntro: "先看这几句，心里有数再下载。",
      faq1Q: "真的免费吗？",
      faq1A: "是的。免费使用，无账号、无内购、无广告。",
      faq2Q: "会上传我的健康数据吗？",
      faq2A: "不会。计算都在本机完成，我们不存你的健康数据。",
      faq3Q: "刚开始为什么显示「学习中」？",
      faq3A: "它需要几天认识你的节奏。睡几晚就好，越用越准。",
      faq4Q: "一定要有 Apple Watch 吗？",
      faq4A: "有表更方便记录睡眠相关数据；只要健康 App 里已有数据，iPhone 也能看。表盘显示需要配对手表。",
      faq5Q: "这是医疗设备吗？",
      faq5A: "不是。仅供个人健康参考，不能代替专业医疗建议。",
      ctaTitle: "准备好了吗？",
      ctaBody: "下载 EasyHRV，明天醒来先看一眼自己的恢复。",
      ctaMail: "联系我们",
      ctaNote: "App Store 即将上架，链接就绪后会更新到本页。",
      footerPrivacy: "隐私政策",
      footerTerms: "用户协议",
      footerContact: "联系",
      footerHome: "首页",
      footerDisclaimer: "EasyHRV 仅供健康参考，不能代替专业医疗建议。",
      contactPageKicker: "联系",
      contactPageTitle: "需要时可以找到我们。",
      contactPageLede: "关于 EasyHRV、隐私或合作——发邮件即可，我们会尽快回复。",
      contactSupportTitle: "支持与产品",
      contactSupportBody: "适合应用问题、漏洞反馈与功能建议。",
      contactSupportBtn: "发邮件给 logstudio.dev@outlook.com",
      contactPublisherTitle: "发布者",
      contactPublisherBody: "LogStudio\nEasyHRV 仅供健康参考，不是医疗机构。",
      contactBeforeTitle: "写信前",
      contactBefore1: "反馈问题时请尽量附上设备型号与系统版本（iPhone / watchOS）。",
      contactBefore2: "请勿在未获要求时发送完整健康导出或其他敏感档案。",
      contactBefore3Prefix: "数据处理方式见",
      contactBefore3Link: "隐私政策",
      legalBack: "← 返回首页",
      legalTermsLink: "用户协议",
      legalPrivacyLink: "隐私政策",
      docTitleIndex: "EasyHRV — 今天你恢复得怎样？",
      docTitleContact: "联系 — EasyHRV",
      docTitlePrivacy: "隐私政策 — EasyHRV",
      docTitleTerms: "用户协议 — EasyHRV",
    },
    en: {
      skip: "Skip to content",
      navLabel: "Primary",
      langLabel: "Language",
      navWho: "Who it's for",
      navHow: "How it works",
      navShots: "Screenshots",
      navFeatures: "Features",
      navFaq: "FAQ",
      navPrivacy: "Privacy",
      navContact: "Contact",
      shotsLabel: "Screenshots",
      shotsTitle: "Take a look",
      shotsSub: "One main screen—on iPhone, Home Screen widgets, and Apple Watch.",
      shot1Cap: "App",
      shot2Cap: "Home Screen widget",
      shot3Cap: "Apple Watch",
      heroMark: "Your daily recovery report",
      heroTitle: 'How <span class="accent">recovered</span> are you today?',
      heroLede: "Based on sleep and your personal baseline—hear what your body is saying.",
      ctaDownload: "Download",
      ctaHow: "See how it works",
      whoLabel: "Who it's for",
      whoTitle: "Are you one of them?",
      whoSub: "No special reason needed—if you want to know whether you’ve bounced back today.",
      who1Title: "People who care about sleep",
      who1Body: "Check recovery first, then decide whether to push or ease off.",
      who2Title: "Training & recovery",
      who2Body: "After hard sessions, use your own baseline to judge if you should load more.",
      who3Title: "Hate complicated reports",
      who3Body: "No lecture of charts. Just Recovering well / Normal / Recovering poorly.",
      who4Title: "Privacy-minded",
      who4Body: "No account, no upload. Health data stays on your phone.",
      stepsLabel: "3 steps",
      stepsTitle: "That simple",
      stepsSub: "Install, allow access, take a glance—that’s it.",
      step1Title: "Download & allow",
      step1Body: "Allow HRV and Sleep access. No sign-up—open and go.",
      step2Title: "Sleep a few nights",
      step2Body: "It learns your rhythm first. After a few days, it gets sharper.",
      step3Title: "Glance once a day",
      step3Body: "App, widget, or watch face—today’s recovery at a glance.",
      featLabel: "Minimal by design",
      featTitle: "Simple, clear enough",
      featSub: "No social feed. No streak pressure. Just one answer: how recovered are you today?",
      feat1Title: "Three recovery states",
      feat1Body: "Recovering well, Normal, or poorly—based on last night’s sleep. Clear without a manual.",
      feat2Title: "Compared only to you",
      feat2Body: "Against your recent rhythm—not leaderboards or empty scores.",
      feat3Title: "Home Screen glance",
      feat3Body: "A big number that’s easy to read, plus Home Screen widgets. Spot today’s status without opening the app.",
      feat4Title: "On your wrist",
      feat4Body: "Apple Watch face complications—tap for details. Raise your wrist, and you’re in control.",
      feat5Title: "Free · No account",
      feat5Body: "No login, no subscription, no ads. Install and go—no tricks.",
      feat6Title: "Stays on your phone",
      feat6Body: "Computed on device. Health data isn’t uploaded. Privacy by default.",
      privLabel: "Privacy",
      privTitle: "Your body data stays yours",
      privIntro: "EasyHRV isn’t built for ads, and we don’t sell data.",
      priv1: "No registration or login",
      priv2: "Health data isn’t uploaded to our servers",
      priv3: "Widgets and watch face use the same on-device result",
      priv4: "No ads, and we don’t sell health data",
      privLink: "Read the Privacy Policy →",
      faqLabel: "FAQ",
      faqTitle: "You might ask",
      faqIntro: "A few quick answers before you download.",
      faq1Q: "Is it really free?",
      faq1A: "Yes. Free to use—no account, no in-app purchases, no ads.",
      faq2Q: "Do you upload my health data?",
      faq2A: "No. Everything is computed on device. We don’t store your health data.",
      faq3Q: "Why does it say “learning” at first?",
      faq3A: "It needs a few days to learn your rhythm. Sleep a few nights—it gets better.",
      faq4Q: "Do I need an Apple Watch?",
      faq4A:
        "A Watch makes sleep-related capture easier. If Health already has data, iPhone works. Watch face needs a paired Watch.",
      faq5Q: "Is this a medical device?",
      faq5A: "No. Personal wellness reference only—not a substitute for professional care.",
      ctaTitle: "Ready?",
      ctaBody: "Download EasyHRV—and check your recovery first thing tomorrow.",
      ctaMail: "Contact us",
      ctaNote: "Coming soon on the App Store. We’ll update this page with the link.",
      footerPrivacy: "Privacy Policy",
      footerTerms: "Terms of Use",
      footerContact: "Contact",
      footerHome: "Home",
      footerDisclaimer: "EasyHRV is for wellness reference only and is not a substitute for professional medical advice.",
      contactPageKicker: "Contact",
      contactPageTitle: "We’re here when you need us.",
      contactPageLede: "About EasyHRV, privacy, or partnerships—email us and we’ll reply soon.",
      contactSupportTitle: "Support & product",
      contactSupportBody: "Best for app issues, bug reports, and feature ideas.",
      contactSupportBtn: "Email logstudio.dev@outlook.com",
      contactPublisherTitle: "Publisher",
      contactPublisherBody: "LogStudio\nEasyHRV is for wellness reference only—not a medical institution.",
      contactBeforeTitle: "Before you write",
      contactBefore1: "For issues, include device model and OS version (iPhone / watchOS) when you can.",
      contactBefore2: "Please don’t send full health exports or other sensitive files unless we ask.",
      contactBefore3Prefix: "How we handle data:",
      contactBefore3Link: "Privacy Policy",
      legalBack: "← Back to home",
      legalTermsLink: "Terms of Use",
      legalPrivacyLink: "Privacy Policy",
      docTitleIndex: "EasyHRV — How recovered are you today?",
      docTitleContact: "Contact — EasyHRV",
      docTitlePrivacy: "Privacy Policy — EasyHRV",
      docTitleTerms: "Terms of Use — EasyHRV",
    },
  };

  const storageKey = "easyhrv-lang";

  function detectLang() {
    const saved = localStorage.getItem(storageKey);
    if (saved === "zh" || saved === "en") return saved;
    const nav = (navigator.language || "zh").toLowerCase();
    return nav.startsWith("zh") ? "zh" : "en";
  }

  function applyLang(lang) {
    const pack = I18N[lang] || I18N.zh;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    localStorage.setItem(storageKey, lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key || !(key in pack)) return;
      el.textContent = pack[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && key in pack) el.innerHTML = pack[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && key in pack) el.setAttribute("aria-label", pack[key]);
    });

    document.querySelectorAll("[data-i18n-multiline]").forEach((el) => {
      const key = el.getAttribute("data-i18n-multiline");
      if (!key || !(key in pack)) return;
      el.innerHTML = pack[key]
        .split("\n")
        .map((line) => line.replace(/</g, "&lt;"))
        .join("<br />");
    });

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-set-lang") === lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    let titleKey = "docTitleIndex";
    if (path.includes("contact")) titleKey = "docTitleContact";
    else if (path.includes("privacy")) titleKey = "docTitlePrivacy";
    else if (path.includes("terms")) titleKey = "docTitleTerms";
    if (pack[titleKey]) document.title = pack[titleKey];

    document.querySelectorAll("[data-lang-panel]").forEach((panel) => {
      const panelLang = panel.getAttribute("data-lang-panel");
      panel.hidden = panelLang !== lang;
    });

    document.querySelectorAll("img[data-src-zh][data-src-en]").forEach((img) => {
      const nextSrc = lang === "en" ? img.getAttribute("data-src-en") : img.getAttribute("data-src-zh");
      if (nextSrc && img.getAttribute("src") !== nextSrc) {
        img.setAttribute("src", nextSrc);
      }
    });
  }

  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-set-lang");
      if (lang === "zh" || lang === "en") applyLang(lang);
    });
  });

  applyLang(detectLang());

  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.dataset.placeholderApplied) return;
      img.dataset.placeholderApplied = "1";
      const name = (img.getAttribute("src") || "").split("/").pop() || "image";
      const canvas = document.createElement("canvas");
      const isLogo = img.classList.contains("brand__logo") || img.width <= 40;
      const isBanner = /banner\.(jpe?g|png|webp)$/i.test(img.getAttribute("src") || "");
      canvas.width = isLogo ? 240 : isBanner ? 1600 : 780;
      canvas.height = isLogo ? 240 : isBanner ? 900 : 1680;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, "#2a2a55");
      g.addColorStop(1, "#12122a");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "rgba(92,110,248,0.55)";
      ctx.lineWidth = 4;
      ctx.setLineDash([14, 10]);
      ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);
      ctx.setLineDash([]);
      ctx.fillStyle = "#EEF0FF";
      ctx.font = `600 ${Math.max(22, canvas.width * 0.045)}px Manrope, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(name, canvas.width / 2, canvas.height / 2 - 12);
      ctx.fillStyle = "#B4B8D9";
      ctx.font = `${Math.max(16, canvas.width * 0.028)}px Manrope, sans-serif`;
      ctx.fillText("replace this file", canvas.width / 2, canvas.height / 2 + 28);
      img.src = canvas.toDataURL("image/png");
      img.style.objectFit = "cover";
    });
  });

  const revealNodes = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealNodes.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.getAttribute("data-reveal-delay") || 0);
          window.setTimeout(() => el.classList.add("is-visible"), delay);
          io.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealNodes.forEach((el) => io.observe(el));
  }
})();
