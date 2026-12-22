/* Celine — Dark Fab / site interactions */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (selector, scope) { return (scope || document).querySelector(selector); };
  var $$ = function (selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); };
  var listify = function (nodes) { return Array.prototype.slice.call(nodes); };

  /* ---------------------------------------------------------------------
     Language / internationalisation
     --------------------------------------------------------------------- */
  var I18N = window.CELINE_I18N || {};
  var currentLang = "en";
  var PAGE = (document.body && document.body.getAttribute("data-page")) || "home";
  var SUPPORTED_LANGS = ["en", "zh-CN", "es", "de"];
  var INTL_LOCALES = { "en": "en-US", "zh-CN": "zh-CN", "es": "es-ES", "de": "de-DE" };
  var EN_UI = {
    "ui.brandHome": "Celine — home",
    "ui.mainNav": "Main navigation",
    "ui.language": "Interface language",
    "ui.menuOpen": "Open navigation menu",
    "ui.menuClose": "Close navigation menu",
    "ui.lightboxClose": "Close image",
    "ui.lightboxPrev": "Previous board",
    "ui.lightboxNext": "Next board",
    "ui.galleryAll": "Showing all {count} boards.",
    "ui.galleryFiltered": "Showing {count} boards in “{label}”.",
    "ui.viewWork": "Enlarge: {title}",
    "ui.errName": "Please enter your name (at least 2 characters).",
    "ui.errEmail": "Please enter a valid email address, e.g. name@company.com.",
    "ui.errType": "Please select a project type.",
    "ui.errMessage": "Please add at least 10 characters describing the board, quantity, or process needs.",
    "ui.summaryTitle": "Celine · Project Brief",
    "ui.summaryName": "Contact: ",
    "ui.summaryEmail": "Email: ",
    "ui.summaryType": "Project type: ",
    "ui.summaryQty": "Estimated quantity: ",
    "ui.summaryLayers": "Layers: ",
    "ui.summaryTimeline": "Target delivery: ",
    "ui.summarySourcing": "Component sourcing: ",
    "ui.summaryTesting": "Testing requirements: ",
    "ui.summaryFiles": "Attachment names: ",
    "ui.summaryDesc": "Project details:",
    "ui.summaryTime": "Generated: ",
    "ui.summaryNote": "(This brief was generated locally on this page and has not been sent.)",
    "ui.copied": "Copied. Paste it and share it with the Celine team.",
    "ui.copyFailed": "Couldn't copy automatically. The brief is selected — press Ctrl / Cmd + C.",
    "meta.title": "Celine | Integrated PCB & PCBA Manufacturing",
    "meta.desc": "Celine is an integrated PCB and PCBA manufacturer in Fuyong, Shenzhen. From PCB fabrication and component sourcing to SMT, DIP, testing and box build — engineered to be inspected.",
    "meta.ogTitle": "Celine | Made to be inspected.",
    "meta.ogDesc": "From PCB fabrication to PCBA delivery, Celine brings complex processes into one controlled, traceable chain."
  };
  function t(key) {
    var dictionary = I18N[currentLang];
    if (dictionary && Object.prototype.hasOwnProperty.call(dictionary, key)) return dictionary[key];
    if (Object.prototype.hasOwnProperty.call(EN_UI, key)) return EN_UI[key];
    return key;
  }
  function normalizeLang(value) {
    if (!value) return "en";
    var lower = String(value).toLowerCase();
    if (lower === "zh" || lower.indexOf("zh-") === 0) return "zh-CN";
    if (lower.indexOf("es") === 0) return "es";
    if (lower.indexOf("de") === 0) return "de";
    return "en";
  }
  var i18nNodes = $$("[data-i18n]");
  var originalMarkup = new Map();
  i18nNodes.forEach(function (node) { originalMarkup.set(node, node.innerHTML); });
  var translatableAttrs = [];
  $$("[data-i18n-attr]").forEach(function (node) {
    node.getAttribute("data-i18n-attr").split(";").forEach(function (entry) {
      var parts = entry.split(":");
      if (parts.length !== 2) return;
      var attribute = parts[0].trim();
      var key = parts[1].trim();
      translatableAttrs.push({ node: node, attribute: attribute, key: key, original: node.getAttribute(attribute) });
    });
  });
  var originalPageTitle = document.title;
  var metaDescription = $('meta[name="description"]');
  var metaOgTitle = $('meta[property="og:title"]');
  var metaOgDescription = $('meta[property="og:description"]');
  var originalMeta = {
    description: metaDescription ? metaDescription.getAttribute("content") : "",
    ogTitle: metaOgTitle ? metaOgTitle.getAttribute("content") : "",
    ogDescription: metaOgDescription ? metaOgDescription.getAttribute("content") : ""
  };
  var galleryOriginals = new Map();
  $$(".gallery-card").forEach(function (card) {
    galleryOriginals.set(card, {
      title: card.getAttribute("data-title") || "",
      meta: card.getAttribute("data-meta") || "",
      desc: card.getAttribute("data-desc") || ""
    });
  });
  var linkRecords = $$("a[href]").map(function (link) {
    return { node: link, original: link.getAttribute("href") };
  });

  /* ---------------------------------------------------------------------
     Header state + mobile navigation
     --------------------------------------------------------------------- */
  var header = $("#site-header");
  var menuToggle = $(".menu-toggle");
  var primaryNav = $("#primary-nav");

  function updateHeader() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 18);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  function closeMenu(returnFocus) {
    if (!menuToggle || !primaryNav) return;
    var wasOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", t("ui.menuOpen"));
    primaryNav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    if (returnFocus && wasOpen) menuToggle.focus();
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? t("ui.menuOpen") : t("ui.menuClose"));
      primaryNav.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });
    primaryNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) closeMenu(true);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1120) closeMenu(false);
    });
  }

  /* ---------------------------------------------------------------------
     Scroll reveal
     --------------------------------------------------------------------- */
  var revealItems = $$("[data-reveal]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------------------------------------------------------------------
     Hero board micro-parallax (pointer devices only)
     --------------------------------------------------------------------- */
  var heroStage = $(".hero-stage");
  if (heroStage && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    var pxFrame = 0;
    var lastPointer = { x: 0, y: 0 };
    var drawParallax = function () {
      pxFrame = 0;
      heroStage.style.setProperty("--px", lastPointer.x.toFixed(3));
      heroStage.style.setProperty("--py", lastPointer.y.toFixed(3));
    };
    heroStage.addEventListener("pointermove", function (event) {
      var rect = heroStage.getBoundingClientRect();
      lastPointer.x = Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5));
      lastPointer.y = Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5));
      if (!pxFrame) pxFrame = window.requestAnimationFrame(drawParallax);
    });
    heroStage.addEventListener("pointerleave", function () {
      heroStage.style.setProperty("--px", "0");
      heroStage.style.setProperty("--py", "0");
    });
  }

  /* ---------------------------------------------------------------------
     Scale stats stay server-rendered as final values. No count-up zero state:
     values must remain readable even if an observer never fires (print, bots,
     reduced motion, or unusual embed heights).
     --------------------------------------------------------------------- */

  /* ---------------------------------------------------------------------
     Process tabs (WAI-ARIA pattern with arrow keys)
     --------------------------------------------------------------------- */
  var processTabs = $$(".process-tab");
  var processPanels = $$(".process-panel");
  function activateProcess(index, shouldFocus) {
    processTabs.forEach(function (tab, i) {
      var active = i === index;
      tab.setAttribute("aria-selected", String(active));
      tab.setAttribute("tabindex", active ? "0" : "-1");
    });
    processPanels.forEach(function (panel, i) { panel.hidden = i !== index; });
    if (shouldFocus) processTabs[index].focus();
  }
  processTabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { activateProcess(i, false); });
    tab.addEventListener("keydown", function (event) {
      var next = null;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (i + 1) % processTabs.length;
      else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (i - 1 + processTabs.length) % processTabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = processTabs.length - 1;
      if (next === null) return;
      event.preventDefault();
      activateProcess(next, true);
    });
  });

  /* ---------------------------------------------------------------------
     Gallery filters + lightbox
     --------------------------------------------------------------------- */
  var filterButtons = $$(".filter-btn");
  var galleryCards = $$(".gallery-card");
  var galleryLive = $("#gallery-live");
  var visibleCards = [];
  var activeFilter = "all";
  var lightbox = $("#lightbox");
  var lightboxImage = $("#lightbox-image");
  var lightboxTitle = $("#lightbox-title");
  var lightboxDesc = $("#lightbox-desc");
  var lightboxMeta = $("#lightbox-meta");
  var lightboxCat = $("#lightbox-cat");
  var lightboxCount = $("#lightbox-count");
  var lightboxOpener = null;
  var currentIndex = 0;

  function updateGalleryLive() {
    if (!galleryLive) return;
    var count = visibleCards.length;
    if (activeFilter === "all") {
      galleryLive.textContent = t("ui.galleryAll").replace("{count}", String(count));
      return;
    }
    var activeButton = filterButtons.filter(function (button) { return button.getAttribute("data-filter") === activeFilter; })[0];
    var label = activeButton ? $("span", activeButton).textContent.trim() : activeFilter;
    galleryLive.textContent = t("ui.galleryFiltered").replace("{label}", label).replace("{count}", String(count));
  }

  function applyFilter(category) {
    activeFilter = category;
    filterButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-filter") === category));
    });
    visibleCards = [];
    galleryCards.forEach(function (card) {
      var show = category === "all" || card.getAttribute("data-cat") === category;
      card.hidden = !show;
      if (show) {
        visibleCards.push(card);
        card.classList.add("is-visible");
      }
    });
    updateGalleryLive();
  }
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () { applyFilter(button.getAttribute("data-filter")); });
  });
  applyFilter(activeFilter);

  function renderLightbox() {
    var card = visibleCards[currentIndex];
    if (!card) return;
    var sourceImage = $("img", card);
    lightboxImage.src = sourceImage.getAttribute("src");
    lightboxImage.alt = sourceImage.getAttribute("alt") || "";
    lightboxTitle.textContent = card.getAttribute("data-title") || "";
    lightboxDesc.textContent = card.getAttribute("data-desc") || "";
    var categoryLabel = $(".gallery-cat", card);
    lightboxCat.textContent = categoryLabel ? categoryLabel.textContent : "";
    lightboxMeta.textContent = card.getAttribute("data-meta") || "";
    lightboxCount.textContent = String(currentIndex + 1).padStart(2, "0") + " / " + String(visibleCards.length).padStart(2, "0");
  }

  function openLightbox(card) {
    if (!lightbox || typeof lightbox.showModal !== "function") return;
    currentIndex = visibleCards.indexOf(card);
    if (currentIndex < 0) currentIndex = 0;
    lightboxOpener = card;
    renderLightbox();
    lightbox.showModal();
    document.body.classList.add("lightbox-open");
  }

  function stepLightbox(direction) {
    if (!visibleCards.length) return;
    currentIndex = (currentIndex + direction + visibleCards.length) % visibleCards.length;
    renderLightbox();
  }

  galleryCards.forEach(function (card) {
    card.addEventListener("click", function () { openLightbox(card); });
  });

  if (lightbox) {
    $(".lightbox-close", lightbox).addEventListener("click", function () { lightbox.close(); });
    $(".lightbox-prev", lightbox).addEventListener("click", function () { stepLightbox(-1); });
    $(".lightbox-next", lightbox).addEventListener("click", function () { stepLightbox(1); });
    lightbox.addEventListener("click", function (event) { if (event.target === lightbox) lightbox.close(); });
    lightbox.addEventListener("keydown", function (event) {
      if (event.key === "Escape") { event.preventDefault(); lightbox.close(); }
      else if (event.key === "ArrowLeft") { event.preventDefault(); stepLightbox(-1); }
      else if (event.key === "ArrowRight") { event.preventDefault(); stepLightbox(1); }
    });
    lightbox.addEventListener("close", function () {
      document.body.classList.remove("lightbox-open");
      if (lightboxOpener && !lightboxOpener.hidden) lightboxOpener.focus();
    });
  }

  /* ---------------------------------------------------------------------
     Project brief builder (front-end only, no network request)
     --------------------------------------------------------------------- */
  var form = $("#project-form");
  var nameInput = $("#name");
  var companyInput = $("#company");
  var emailInput = $("#email");
  var typeInput = $("#project-type");
  var layersInput = $("#layers");
  var quantityInput = $("#quantity");
  var timelineInput = $("#timeline");
  var sourcingInput = $("#sourcing");
  var testingInput = $("#testing");
  var messageInput = $("#message");
  var filesInput = $("#files");
  var fileList = $("#file-list");
  var resultBox = $("#form-result");
  var summaryOutput = $("#summary-text");
  var copyButton = $("#copy-summary");
  var resetButton = $("#reset-form");
  var copyStatus = $("#copy-status");
  var summaryText = "";
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setFieldError(input, message) {
    if (!input) return;
    var field = input.closest(".field");
    if (!field) return;
    field.classList.toggle("has-error", Boolean(message));
    var error = document.getElementById(input.id + "-error");
    if (error) error.textContent = message || "";
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateForm() {
    var firstInvalid = null;
    function fail(input, message) {
      setFieldError(input, message);
      if (!firstInvalid) firstInvalid = input;
    }

    if (nameInput.value.trim().length < 2) fail(nameInput, t("ui.errName"));
    else setFieldError(nameInput, "");

    if (!emailPattern.test(emailInput.value.trim())) fail(emailInput, t("ui.errEmail"));
    else setFieldError(emailInput, "");

    if (!typeInput.value) fail(typeInput, t("ui.errType"));
    else setFieldError(typeInput, "");

    if (messageInput.value.trim().length < 10) fail(messageInput, t("ui.errMessage"));
    else setFieldError(messageInput, "");

    return firstInvalid;
  }

  function hideResult() {
    if (!resultBox) return;
    if (!resultBox.hidden) resultBox.hidden = true;
    if (copyStatus) copyStatus.textContent = "";
    summaryText = "";
  }

  function selectedLabel(input) {
    if (!input || !input.options || input.selectedIndex < 0) return "";
    var option = input.options[input.selectedIndex];
    return option ? option.textContent.trim() : "";
  }

  function selectedFileNames() {
    if (!filesInput || !filesInput.files) return [];
    return listify(filesInput.files).map(function (file) { return file.name; });
  }

  function buildSummary() {
    var now = new Date();
    var stamp = new Intl.DateTimeFormat(INTL_LOCALES[currentLang] || "en-US", {
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hour12: false
    }).format(now);
    var company = companyInput.value.trim();
    var quantity = quantityInput.value.trim();
    var timeline = timelineInput ? timelineInput.value.trim() : "";
    var testing = testingInput ? testingInput.value.trim() : "";
    var layersLabel = layersInput && layersInput.value ? selectedLabel(layersInput) : "";
    var sourcingLabel = sourcingInput && sourcingInput.value ? selectedLabel(sourcingInput) : "";
    var fileNames = selectedFileNames();
    var typeLabel = selectedLabel(typeInput) || typeInput.value;
    var lines = [
      t("ui.summaryTitle"),
      "────────────────────────",
      t("ui.summaryName") + nameInput.value.trim() + (company ? " / " + company : ""),
      t("ui.summaryEmail") + emailInput.value.trim(),
      t("ui.summaryType") + typeLabel,
      layersLabel ? t("ui.summaryLayers") + layersLabel : null,
      quantity ? t("ui.summaryQty") + quantity : null,
      timeline ? t("ui.summaryTimeline") + timeline : null,
      sourcingLabel ? t("ui.summarySourcing") + sourcingLabel : null,
      testing ? t("ui.summaryTesting") + testing : null,
      fileNames.length ? t("ui.summaryFiles") + fileNames.join(", ") : null,
      "",
      t("ui.summaryDesc"),
      messageInput.value.trim(),
      "",
      t("ui.summaryTime") + stamp,
      t("ui.summaryNote")
    ];
    return lines.filter(function (line) { return line !== null; }).join("\n");
  }

  function handleFormUpdate(event) {
    if (event.target && event.target.id && document.getElementById(event.target.id + "-error")) {
      setFieldError(event.target, "");
    }
    hideResult();
  }
  if (form) {
    form.addEventListener("input", handleFormUpdate);
    form.addEventListener("change", handleFormUpdate);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var firstInvalid = validateForm();
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      summaryText = buildSummary();
      summaryOutput.textContent = summaryText;
      resultBox.hidden = false;
      if (copyStatus) copyStatus.textContent = "";
      resultBox.focus({ preventScroll: true });
      resultBox.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
    });

    if (filesInput) {
      filesInput.addEventListener("change", function () {
        if (fileList) fileList.textContent = selectedFileNames().join(" · ");
      });
    }
  }

  function fallbackCopy(text) {
    var helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.top = "0";
    helper.style.left = "-9999px";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    var succeeded = false;
    try { succeeded = document.execCommand("copy"); } catch (error) { succeeded = false; }
    helper.remove();
    return succeeded;
  }

  function selectSummaryText() {
    if (!summaryOutput || !window.getSelection || !document.createRange) return;
    var range = document.createRange();
    range.selectNodeContents(summaryOutput);
    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }

  if (copyButton) {
    copyButton.addEventListener("click", async function () {
      if (!summaryText) return;
      var copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(summaryText);
          copied = true;
        }
      } catch (error) { copied = false; }
      if (!copied) copied = fallbackCopy(summaryText);
      if (copied) {
        copyStatus.textContent = t("ui.copied");
      } else {
        selectSummaryText();
        copyStatus.textContent = t("ui.copyFailed");
      }
    });
  }

  if (resetButton) {
    resetButton.addEventListener("click", function () {
      form.reset();
      [nameInput, companyInput, emailInput, typeInput, layersInput, quantityInput, timelineInput, sourcingInput, testingInput, messageInput].forEach(function (input) {
        if (input) setFieldError(input, "");
      });
      if (fileList) fileList.textContent = "";
      hideResult();
      nameInput.focus();
    });
  }

  // Keep Ctrl / Cmd + Enter as a convenient submit shortcut from the textarea.
  if (form && messageInput) {
    messageInput.addEventListener("keydown", function (event) {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
        event.preventDefault();
        form.requestSubmit();
      }
    });
  }

  /* ---------------------------------------------------------------------
     Apply a language to the whole page, including dynamic components
     --------------------------------------------------------------------- */
  function clearFormFeedback() {
    [nameInput, companyInput, emailInput, typeInput, layersInput, quantityInput, timelineInput, sourcingInput, testingInput, messageInput].forEach(function (input) {
      if (input) setFieldError(input, "");
    });
    hideResult();
  }

  function localizedHref(href, language) {
    if (!href || href.charAt(0) === "#" || /^[a-z][a-z0-9+.-]*:/i.test(href)) return href;
    var hash = "";
    var hashIndex = href.indexOf("#");
    var beforeHash = href;
    if (hashIndex !== -1) {
      hash = href.slice(hashIndex);
      beforeHash = href.slice(0, hashIndex);
    }
    var path = beforeHash.split("?")[0];
    if (!path || !/\.html$/i.test(path)) return href;
    return path + (language === "en" ? "" : "?lang=" + encodeURIComponent(language)) + hash;
  }

  function applyLanguage(language) {
    currentLang = normalizeLang(language);
    var dictionary = currentLang === "en" ? null : I18N[currentLang];
    document.documentElement.lang = currentLang;

    i18nNodes.forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      node.innerHTML = dictionary && Object.prototype.hasOwnProperty.call(dictionary, key) ? dictionary[key] : originalMarkup.get(node);
    });
    translatableAttrs.forEach(function (entry) {
      var value = dictionary && Object.prototype.hasOwnProperty.call(dictionary, entry.key) ? dictionary[entry.key] : entry.original;
      if (value != null) entry.node.setAttribute(entry.attribute, value);
    });

    var titleKey = PAGE === "home" ? "meta.title" : "meta." + PAGE + ".title";
    var descKey = PAGE === "home" ? "meta.desc" : "meta." + PAGE + ".desc";
    var ogTitleKey = PAGE === "home" ? "meta.ogTitle" : titleKey;
    var ogDescKey = PAGE === "home" ? "meta.ogDesc" : descKey;
    var translatedTitle = dictionary && dictionary[titleKey];
    var translatedDesc = dictionary && dictionary[descKey];
    document.title = translatedTitle || originalPageTitle;
    if (metaDescription) metaDescription.setAttribute("content", translatedDesc || originalMeta.description);
    if (metaOgTitle) metaOgTitle.setAttribute("content", (dictionary && dictionary[ogTitleKey]) || translatedTitle || originalMeta.ogTitle);
    if (metaOgDescription) metaOgDescription.setAttribute("content", (dictionary && dictionary[ogDescKey]) || translatedDesc || originalMeta.ogDescription);

    linkRecords.forEach(function (record) {
      record.node.setAttribute("href", localizedHref(record.original, currentLang));
    });

    galleryCards.forEach(function (card) {
      var workKey = card.getAttribute("data-work");
      var original = galleryOriginals.get(card);
      if (!workKey || !original) return;
      var title = dictionary && dictionary["work." + workKey + ".title"] ? dictionary["work." + workKey + ".title"] : original.title;
      var meta = dictionary && dictionary["work." + workKey + ".meta"] ? dictionary["work." + workKey + ".meta"] : original.meta;
      var desc = dictionary && dictionary["work." + workKey + ".desc"] ? dictionary["work." + workKey + ".desc"] : original.desc;
      card.setAttribute("data-title", title);
      card.setAttribute("data-meta", meta);
      card.setAttribute("data-desc", desc);
      var titleNode = $(".gallery-title", card);
      var metaNode = $(".gallery-meta", card);
      if (titleNode) titleNode.textContent = title;
      if (metaNode) metaNode.textContent = meta;
      card.setAttribute("aria-label", t("ui.viewWork").replace("{title}", title));
    });

    if (menuToggle) {
      menuToggle.setAttribute("aria-label", menuToggle.getAttribute("aria-expanded") === "true" ? t("ui.menuClose") : t("ui.menuOpen"));
    }
    if (languageSelect) languageSelect.value = currentLang;
    clearFormFeedback();
    updateGalleryLive();
    if (lightbox && lightbox.open) renderLightbox();
  }

  var languageSelect = $("#language-select");
  if (languageSelect) {
    languageSelect.addEventListener("change", function () {
      switchLanguage(languageSelect.value, true);
    });
  }

  function switchLanguage(language, persist) {
    var normalized = normalizeLang(language);
    applyLanguage(normalized);
    if (!persist) return;
    try { window.localStorage.setItem("celine-lang", normalized); } catch (error) { /* storage can be unavailable in private mode */ }
    try {
      var url = new URL(window.location.href);
      if (normalized === "en") url.searchParams.delete("lang");
      else url.searchParams.set("lang", normalized);
      window.history.replaceState(null, "", url.href);
    } catch (error) { /* history may be unavailable on file:// in some browsers */ }
  }

  function initialLanguage() {
    try {
      var fromQuery = new URLSearchParams(window.location.search).get("lang");
      if (fromQuery) return normalizeLang(fromQuery);
    } catch (error) { /* ignore malformed query strings */ }
    try {
      var saved = window.localStorage.getItem("celine-lang");
      if (saved) return normalizeLang(saved);
    } catch (error) { /* ignore unavailable storage */ }
    return "en";
  }

  // Gracefully forward old single-page anchor links to their new dedicated pages.
  if (PAGE === "home" && window.location.hash) {
    var legacyDestinations = {
      "#capabilities": "capabilities.html",
      "#process": "process.html",
      "#quality": "quality.html",
      "#industries": "industries.html",
      "#work": "gallery.html",
      "#gallery": "gallery.html",
      "#about": "about.html",
      "#contact": "quote.html",
      "#quote": "quote.html"
    };
    var destination = legacyDestinations[window.location.hash];
    if (destination) {
      window.location.replace(destination + window.location.search);
      return;
    }
  }

  applyLanguage(initialLanguage());
})();
