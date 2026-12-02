/* ==========================================================================
   LPU x FSA DV Architecture Portal -- Shared Shell & Trilingual Engine
   Supports: VI (Tiếng Việt) | EN (English) | ZH (中文)
   ========================================================================== */
(function () {
  const LANG_KEY = "lpu_fsa_dv_lang";
  const THEME_KEY = "lpu_fsa_dv_theme";

  const SHELL_I18N = {
    vi: {
      rail_ver: "PHIÊN BẢN",
      rail_future: "Mở rộng:\nBeta / ...",
      tree_kicker: "KIẾN TRÚC PHẦN CỨNG · DV",
      tree_search: "Tìm tên khối hoặc file .sv...",
      tree_overview: "Bản đồ kiến trúc (6 Tầng)",
      badge_ready: "SẴN SÀNG",
      badge_soon: "KẾ TIẾP",
      btn_menu: "Danh mục",
      theme_to_dark: "Tối",
      theme_to_light: "Sáng",
      crumb_root: "Tài liệu DV"
    },
    en: {
      rail_ver: "VERSION",
      rail_future: "Extensible:\nBeta / ...",
      tree_kicker: "HARDWARE ARCH · DV SPEC",
      tree_search: "Filter module or .sv file...",
      tree_overview: "Architecture Map (6 Tiers)",
      badge_ready: "READY",
      badge_soon: "PLANNED",
      btn_menu: "Menu",
      theme_to_dark: "Dark",
      theme_to_light: "Light",
      crumb_root: "DV Specs"
    },
    zh: {
      rail_ver: "架构版本",
      rail_future: "后续扩展:\nBeta / ...",
      tree_kicker: "硬件架构 · 验证规格书",
      tree_search: "搜索模块名或 .sv 文件...",
      tree_overview: "架构总览图 (6 层级)",
      badge_ready: "已就绪",
      badge_soon: "规划中",
      btn_menu: "目录",
      theme_to_dark: "深色",
      theme_to_light: "浅色",
      crumb_root: "验证文档"
    }
  };

  function getLang() {
    const saved = localStorage.getItem(LANG_KEY);
    return (saved === "en" || saved === "zh" || saved === "vi") ? saved : "vi";
  }

  function getTheme() {
    return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    const lang = getLang();
    const s = SHELL_I18N[lang];
    document.querySelectorAll("[data-dv-theme-btn]").forEach((btn) => {
      btn.textContent = theme === "dark" ? s.theme_to_light : s.theme_to_dark;
    });
  }

  function applyI18n(lang) {
    document.documentElement.setAttribute("lang", lang);
    const pageDict = (window.PAGE_I18N && window.PAGE_I18N[lang]) || {};
    const shellDict = SHELL_I18N[lang] || SHELL_I18N.vi;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k in pageDict) {
        el.textContent = pageDict[k];
      } else if (k in shellDict) {
        el.textContent = shellDict[k];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (k in pageDict) {
        el.innerHTML = pageDict[k];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (k in shellDict) {
        el.setAttribute("placeholder", shellDict[k]);
      } else if (k in pageDict) {
        el.setAttribute("placeholder", pageDict[k]);
      }
    });

    if (pageDict._doc_title) {
      document.title = pageDict._doc_title;
    }

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang-btn") === lang);
    });

    applyTheme(getTheme());
  }

  function renderNavigation(rootPrefix, activeVersionId, activeModuleKey, lang, filterText) {
    const reg = window.DV_REGISTRY;
    if (!reg) return;
    const s = SHELL_I18N[lang] || SHELL_I18N.vi;
    const ver = reg.versions.find((v) => v.id === activeVersionId) || reg.versions[0];

    // 1. Version Rail (far-left frame)
    const railList = document.getElementById("dv-version-list");
    if (railList) {
      railList.innerHTML = "";
      reg.versions.forEach((v) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "version-pill" + (v.id === ver.id ? " active" : "");
        btn.setAttribute("data-ver-id", v.id);
        btn.innerHTML =
          '<span class="version-pill-name">' + v.name + '</span>' +
          '<span class="version-pill-tag">' + v.tag + '</span>';
        btn.addEventListener("click", () => {
          if (v.id !== activeVersionId && v.overviewHref) {
            window.location.href = rootPrefix + v.overviewHref;
          }
        });
        railList.appendChild(btn);
      });
    }

    const railFuture = document.getElementById("dv-rail-future");
    if (railFuture) {
      railFuture.innerHTML = s.rail_future.replace("\n", "<br>");
    }

    // 2. Architecture Tree Header
    const verTitle = document.getElementById("dv-tree-ver-title");
    const verSub = document.getElementById("dv-tree-ver-sub");
    if (verTitle) verTitle.textContent = "Version " + ver.name + " (" + ver.tag + ")";
    if (verSub) verSub.textContent = ver.subtitle[lang] || ver.subtitle.en;

    // 3. Overview Link + Collapsible Tiers
    const treeBody = document.getElementById("dv-tree-body");
    if (!treeBody) return;
    treeBody.innerHTML = "";

    const totalMods = ver.tiers.reduce((acc, t) => acc + t.modules.length, 0);
    const ovLink = document.createElement("a");
    ovLink.className = "tree-overview-link" + (activeModuleKey === "overview" ? " active" : "");
    ovLink.href = rootPrefix + ver.overviewHref;
    ovLink.innerHTML = '<span>' + s.tree_overview + '</span><span class="mono" style="font-size:11px;">' + totalMods + '</span>';
    treeBody.appendChild(ovLink);

    const q = (filterText || "").trim().toLowerCase();

    ver.tiers.forEach((tier) => {
      const matchedMods = tier.modules.filter((m) => {
        if (!q) return true;
        return (
          m.name.toLowerCase().includes(q) ||
          m.rtl.toLowerCase().includes(q) ||
          m.id.toLowerCase().includes(q) ||
          (m.summary[lang] || "").toLowerCase().includes(q)
        );
      });
      if (q && matchedMods.length === 0) return;

      const group = document.createElement("div");
      group.className = "tier-group";

      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "tier-toggle";
      toggle.innerHTML =
        '<span>' + (tier.label[lang] || tier.label.en) + '</span>' +
        '<span class="tier-caret">v</span>';
      toggle.addEventListener("click", () => {
        group.classList.toggle("collapsed");
      });
      group.appendChild(toggle);

      const ul = document.createElement("ul");
      ul.className = "tier-items";

      matchedMods.forEach((m) => {
        const li = document.createElement("li");
        const isReady = m.status === "ready" && m.href;
        const el = document.createElement(isReady ? "a" : "div");
        el.className = "mod-link" +
          (m.key === activeModuleKey ? " active" : "") +
          (isReady ? "" : " planned");
        if (isReady) {
          el.href = rootPrefix + m.href;
        }
        el.title = m.rtl;
        const badgeCls = isReady ? "mb-ready" : "mb-soon";
        const badgeTxt = isReady ? s.badge_ready : s.badge_soon;
        el.innerHTML =
          '<span class="mod-id">' + m.id + '</span>' +
          '<span class="mod-name">' + m.name + '</span>' +
          '<span class="mod-badge ' + badgeCls + '">' + badgeTxt + '</span>';
        li.appendChild(el);
        ul.appendChild(li);
      });

      group.appendChild(ul);
      treeBody.appendChild(group);
    });
  }

  function buildShellScaffold() {
    const body = document.body;
    const rootPrefix = body.getAttribute("data-root") || "./";
    const activeVer = body.getAttribute("data-version") || "alpha";
    const activeMod = body.getAttribute("data-module") || "overview";
    const crumbTierKey = body.getAttribute("data-crumb-tier") || "";
    const crumbModText = body.getAttribute("data-crumb-mod") || "";

    const shellMount = document.getElementById("dv-shell-mount");
    const topbarMount = document.getElementById("dv-topbar-mount");

    if (shellMount) {
      shellMount.innerHTML =
        '<nav class="version-rail" aria-label="Hardware Versions">' +
          '<a class="rail-logo" href="' + rootPrefix + 'index.html" title="LPU x FSA DV Portal">FSA</a>' +
          '<div class="rail-heading" data-i18n="rail_ver">VERSION</div>' +
          '<div class="version-list" id="dv-version-list"></div>' +
          '<div class="rail-future" id="dv-rail-future"></div>' +
        '</nav>' +
        '<aside class="arch-tree" aria-label="Architecture Modules">' +
          '<div class="tree-header">' +
            '<div class="tree-kicker" data-i18n="tree_kicker">HARDWARE ARCH · DV SPEC</div>' +
            '<div class="tree-ver-title" id="dv-tree-ver-title">Version Alpha</div>' +
            '<div class="tree-ver-sub" id="dv-tree-ver-sub"></div>' +
          '</div>' +
          '<div class="tree-search-wrap">' +
            '<input id="dv-tree-search" class="tree-search" type="search" data-i18n-placeholder="tree_search" placeholder="Filter module...">' +
          '</div>' +
          '<div class="tree-body" id="dv-tree-body"></div>' +
        '</aside>';
    }

    if (topbarMount) {
      const tierCrumb = crumbTierKey
        ? '<span class="crumb-sep">/</span><span data-i18n="' + crumbTierKey + '"></span>'
        : '';
      const modCrumb = crumbModText
        ? '<span class="crumb-sep">/</span><strong>' + crumbModText + '</strong>'
        : '';

      topbarMount.innerHTML =
        '<div class="topbar-left">' +
          '<button type="button" class="mobile-nav-btn" id="dv-mobile-btn" data-i18n="btn_menu">Menu</button>' +
          '<div class="crumb">' +
            '<span data-i18n="crumb_root">DV Specs</span>' +
            '<span class="crumb-sep">/</span>' +
            '<span class="mono">Alpha</span>' +
            tierCrumb +
            modCrumb +
          '</div>' +
        '</div>' +
        '<div class="topbar-right">' +
          '<div class="lang-switch" role="group" aria-label="Language Switcher">' +
            '<button type="button" class="lang-btn" data-lang-btn="vi">VI</button>' +
            '<button type="button" class="lang-btn" data-lang-btn="en">EN</button>' +
            '<button type="button" class="lang-btn" data-lang-btn="zh">中文</button>' +
          '</div>' +
          '<button type="button" class="theme-toggle-btn" data-dv-theme-btn>Dark</button>' +
        '</div>';
    }

    let currentLang = getLang();
    let currentFilter = "";

    function refreshAll() {
      renderNavigation(rootPrefix, activeVer, activeMod, currentLang, currentFilter);
      applyI18n(currentLang);
      window.dispatchEvent(new CustomEvent("dv:langchange", { detail: { lang: currentLang } }));
    }

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentLang = btn.getAttribute("data-lang-btn");
        localStorage.setItem(LANG_KEY, currentLang);
        refreshAll();
      });
    });

    document.querySelectorAll("[data-dv-theme-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = getTheme() === "dark" ? "light" : "dark";
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    });

    const searchEl = document.getElementById("dv-tree-search");
    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        currentFilter = e.target.value || "";
        renderNavigation(rootPrefix, activeVer, activeMod, currentLang, currentFilter);
      });
    }

    const mobBtn = document.getElementById("dv-mobile-btn");
    if (mobBtn) {
      mobBtn.addEventListener("click", () => {
        document.body.classList.toggle("nav-open");
      });
    }

    window.DV_SHELL = {
      getLang: () => currentLang,
      setLang: (l) => {
        currentLang = l;
        localStorage.setItem(LANG_KEY, l);
        refreshAll();
      }
    };

    applyTheme(getTheme());
    refreshAll();
  }

  document.addEventListener("DOMContentLoaded", buildShellScaffold);
})();
