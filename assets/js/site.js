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
    "ui.errLayers": "Please select the PCB layers, or choose “Not sure yet”.",
    "ui.errQty": "Please enter the quantity you are planning.",
    "ui.errDimensions": "Please enter the board dimensions, or write “not sure yet”.",
    "ui.errThickness": "Please enter the board thickness, or write “recommend one”.",
    "ui.errFinish": "Please select a surface finish, or choose “Not sure yet”.",
    "ui.errTimeline": "Please add your target delivery date or timing, or write “flexible”.",
    "ui.errGerber": "Please tell us if your Gerber files are ready.",
    "ui.errMessage": "Please add at least 10 characters describing the board, quantity, or process needs.",
    "ui.errConsent": "Please agree to be contacted about your inquiry.",
    "ui.summaryTitle": "Celine · Inquiry Summary",
    "ui.summaryName": "Contact: ",
    "ui.summaryEmail": "Email: ",
    "ui.summaryType": "Project type: ",
    "ui.summaryQty": "Estimated quantity: ",
    "ui.summaryLayers": "Layers: ",
    "ui.summaryDimensions": "Board dimensions: ",
    "ui.summaryThickness": "Board thickness: ",
    "ui.summaryFinish": "Surface finish: ",
    "ui.summaryGerber": "Gerber files: ",
    "ui.summaryTimeline": "Target delivery: ",
    "ui.summarySourcing": "Component sourcing: ",
    "ui.summaryTesting": "Testing requirements: ",
    "ui.summaryFiles": "Attachment names: ",
    "ui.summaryDesc": "Project details:",
    "ui.summaryTime": "Generated: ",
    "ui.summaryNote": "(A copy of your submitted inquiry for your records.)",
    "ui.copied": "Copied. Keep this copy for your records.",
    "ui.copyFailed": "Couldn't copy automatically. The summary is selected — press Ctrl / Cmd + C.",
    "form.sending": "Sending your inquiry…",
    "form.sendSuccess": "Thank you — your inquiry has been sent.",
    "form.sendError": "The inquiry could not be sent. Please check your connection and try again.",
    "form.sendPartialEmail": "Your inquiry was emailed, but the class inquiry record was not confirmed. Please try again so both channels receive it.",
    "form.sendPartialClass": "The class inquiry record was saved, but the email delivery was not confirmed. Please check your connection and try again.",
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
     Inquiry delivery: one submission sends both an email through FormSubmit
     and a record to the class inquiry endpoint. The owner supplied the real
     name (no numeric ID); the class system records inquiries by that name.
     --------------------------------------------------------------------- */
  var INQUIRY_ENDPOINT = "https://formsubmit.co/ajax/3435552427@qq.com";
  var CLASS_INQUIRY_ENDPOINT = "https://inquiry-proxy.cpu152650311.workers.dev/inquiry";
  var CLASS_SOURCE = "黄炽林";
  var form = $("#project-form");
  var nameInput = $("#name");
  var companyInput = $("#company");
  var emailInput = $("#email");
  var typeInput = $("#project-type");
  var layersInput = $("#layers");
  var quantityInput = $("#quantity");
  var dimensionsInput = $("#dimensions");
  var thicknessInput = $("#thickness");
  var finishInput = $("#surface-finish");
  var timelineInput = $("#timeline");
  var gerberInput = $("#gerber-status");
  var sourcingInput = $("#sourcing");
  var testingInput = $("#testing");
  var messageInput = $("#message");
  var filesInput = $("#files");
  var consentInput = $("#inquiry-consent");
  var fileList = $("#file-list");
  var resultBox = $("#form-result");
  var summaryOutput = $("#summary-text");
  var copyButton = $("#copy-summary");
  var resetButton = $("#reset-form");
  var copyStatus = $("#copy-status");
  var inquiryStatus = $("#inquiry-status");
  var honeyInput = form ? form.querySelector('input[name="_honey"]') : null;
  var submitButton = form ? form.querySelector('button[type="submit"]') : null;
  var isSendingInquiry = false;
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

    if (!layersInput.value) fail(layersInput, t("ui.errLayers"));
    else setFieldError(layersInput, "");

    if (!quantityInput.value.trim()) fail(quantityInput, t("ui.errQty"));
    else setFieldError(quantityInput, "");

    if (!dimensionsInput.value.trim()) fail(dimensionsInput, t("ui.errDimensions"));
    else setFieldError(dimensionsInput, "");

    if (!thicknessInput.value.trim()) fail(thicknessInput, t("ui.errThickness"));
    else setFieldError(thicknessInput, "");

    if (!finishInput.value) fail(finishInput, t("ui.errFinish"));
    else setFieldError(finishInput, "");

    if (!timelineInput.value.trim()) fail(timelineInput, t("ui.errTimeline"));
    else setFieldError(timelineInput, "");

    if (!gerberInput.value) fail(gerberInput, t("ui.errGerber"));
    else setFieldError(gerberInput, "");

    if (messageInput.value.trim().length < 10) fail(messageInput, t("ui.errMessage"));
    else setFieldError(messageInput, "");

    if (consentInput && !consentInput.checked) fail(consentInput, t("ui.errConsent"));
    else setFieldError(consentInput, "");

    return firstInvalid;
  }

  function hideResult() {
    if (!resultBox) return;
    if (!resultBox.hidden) resultBox.hidden = true;
    if (copyStatus) copyStatus.textContent = "";
    if (inquiryStatus) {
      inquiryStatus.textContent = "";
      inquiryStatus.classList.remove("is-success", "is-error");
    }
    summaryText = "";
  }

  function setInquiryStatus(message, kind) {
    if (!inquiryStatus) return;
    inquiryStatus.textContent = message || "";
    inquiryStatus.classList.toggle("is-success", kind === "success");
    inquiryStatus.classList.toggle("is-error", kind === "error");
  }

  function setSubmitting(sending) {
    isSendingInquiry = sending;
    if (form) form.setAttribute("aria-busy", sending ? "true" : "false");
    if (submitButton) submitButton.disabled = sending;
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
    var dimensions = dimensionsInput ? dimensionsInput.value.trim() : "";
    var thickness = thicknessInput ? thicknessInput.value.trim() : "";
    var finishLabel = finishInput && finishInput.value ? selectedLabel(finishInput) : "";
    var gerberLabel = gerberInput && gerberInput.value ? selectedLabel(gerberInput) : "";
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
      dimensions ? t("ui.summaryDimensions") + dimensions : null,
      thickness ? t("ui.summaryThickness") + thickness : null,
      finishLabel ? t("ui.summaryFinish") + finishLabel : null,
      timeline ? t("ui.summaryTimeline") + timeline : null,
      gerberLabel ? t("ui.summaryGerber") + gerberLabel : null,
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
    if (isSendingInquiry) return;
    if (event.target && event.target.id && document.getElementById(event.target.id + "-error")) {
      setFieldError(event.target, "");
    }
    hideResult();
  }
  if (form) {
    form.addEventListener("input", handleFormUpdate);
    form.addEventListener("change", handleFormUpdate);

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      if (isSendingInquiry) return;
      var firstInvalid = validateForm();
      if (firstInvalid) {
        hideResult();
        firstInvalid.focus();
        return;
      }
      hideResult();

      // Bots that fill the invisible field are silently ignored.
      if (honeyInput && honeyInput.value.trim() !== "") {
        form.reset();
        if (fileList) fileList.textContent = "";
        setInquiryStatus(t("form.sendSuccess"), "success");
        return;
      }

      var pendingSummary = buildSummary();
      var inquiryName = nameInput.value.trim();
      var inquiryEmail = emailInput.value.trim();
      var payload = {
        name: inquiryName,
        email: inquiryEmail,
        company: companyInput.value.trim(),
        message: messageInput.value.trim(),
        _subject: "Celine website inquiry — " + inquiryName,
        _replyto: inquiryEmail,
        _template: "table",
        _captcha: "false",
        _honey: ""
      };
      payload["Project type"] = selectedLabel(typeInput) || typeInput.value;
      if (layersInput && layersInput.value) payload["PCB layers"] = selectedLabel(layersInput);
      if (quantityInput && quantityInput.value.trim()) payload["Estimated quantity"] = quantityInput.value.trim();
      if (dimensionsInput && dimensionsInput.value.trim()) payload["Board dimensions"] = dimensionsInput.value.trim();
      if (thicknessInput && thicknessInput.value.trim()) payload["Board thickness"] = thicknessInput.value.trim();
      if (finishInput && finishInput.value) payload["Surface finish"] = selectedLabel(finishInput);
      if (timelineInput && timelineInput.value.trim()) payload["Target delivery"] = timelineInput.value.trim();
      if (gerberInput && gerberInput.value) payload["Gerber files"] = selectedLabel(gerberInput);
      if (sourcingInput && sourcingInput.value) payload["Component sourcing"] = selectedLabel(sourcingInput);
      if (testingInput && testingInput.value.trim()) payload["Testing requirements"] = testingInput.value.trim();
      var attachmentNames = selectedFileNames();
      if (attachmentNames.length) payload["Attachment names (not uploaded)"] = attachmentNames.join(", ");
      var classMessage = messageInput.value.trim();
      var extraLines = [];
      ["Project type", "PCB layers", "Estimated quantity", "Board dimensions", "Board thickness", "Surface finish", "Target delivery", "Gerber files", "Component sourcing", "Testing requirements", "Attachment names (not uploaded)"].forEach(function (key) {
        if (payload[key]) extraLines.push(key + ": " + payload[key]);
      });
      if (extraLines.length) classMessage += "\n\n---\n" + extraLines.join("\n");
      var classPayload = {
        source: CLASS_SOURCE,
        name: inquiryName,
        email: inquiryEmail,
        company: companyInput.value.trim(),
        message: classMessage,
        site_url: window.location.origin,
        page: window.location.pathname,
        _honey: ""
      };

      setSubmitting(true);
      setInquiryStatus(t("form.sending"), "");
      var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      var timeoutId = controller ? window.setTimeout(function () { controller.abort(); }, 20000) : null;
      try {
        var emailTask = fetch(INQUIRY_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload),
          signal: controller ? controller.signal : undefined
        }).then(async function (response) {
          var responseText = await response.text();
          var data = null;
          try { data = JSON.parse(responseText); } catch (error) { data = null; }
          var accepted = data && (data.success === true || data.success === "true" || data.success === 1 || data.success === "1");
          return { ok: Boolean(response.ok && accepted), status: response.status, data: data };
        }).catch(function (error) {
          return { ok: false, error: String(error && error.message || error) };
        });
        var classTask = fetch(CLASS_INQUIRY_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(classPayload),
          signal: controller ? controller.signal : undefined
        }).then(async function (response) {
          var responseText = await response.text();
          var data = null;
          try { data = JSON.parse(responseText); } catch (error) { data = null; }
          var accepted = data && (data.success === true || data.success === "true" || data.success === 1 || data.success === "1");
          return { ok: Boolean(response.ok && accepted), status: response.status, data: data };
        }).catch(function (error) {
          return { ok: false, error: String(error && error.message || error) };
        });
        var results = await Promise.all([emailTask, classTask]);
        var emailAccepted = results[0].ok;
        var classAccepted = results[1].ok;
        if (!emailAccepted || !classAccepted) {
          setInquiryStatus(t(emailAccepted ? "form.sendPartialEmail" : (classAccepted ? "form.sendPartialClass" : "form.sendError")), "error");
          return;
        }

        summaryText = pendingSummary;
        summaryOutput.textContent = summaryText;
        if (copyStatus) copyStatus.textContent = "";
        form.reset();
        if (fileList) fileList.textContent = "";
        resultBox.hidden = false;
        setInquiryStatus(t("form.sendSuccess"), "success");
        resultBox.focus({ preventScroll: true });
        resultBox.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
      } finally {
        if (timeoutId) window.clearTimeout(timeoutId);
        setSubmitting(false);
      }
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
      [nameInput, companyInput, emailInput, typeInput, layersInput, quantityInput, dimensionsInput, thicknessInput, finishInput, timelineInput, gerberInput, sourcingInput, testingInput, messageInput, consentInput].forEach(function (input) {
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
    [nameInput, companyInput, emailInput, typeInput, layersInput, quantityInput, dimensionsInput, thicknessInput, finishInput, timelineInput, gerberInput, sourcingInput, testingInput, messageInput, consentInput].forEach(function (input) {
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
    updateReaderUI();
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

  /* ---------------------------------------------------------------------
     Day 4 editorial interactions: reading progress, TOC, stackup tabs,
     a local checklist and journal filters. All state is in the page only.
     --------------------------------------------------------------------- */
  var readerReduceMotion = false;
  try { readerReduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (error) { /* older browser */ }

  function setActiveToc(layout, id) {
    if (!layout) return;
    layout.querySelectorAll(".article-toc a[data-toc]").forEach(function (link) {
      var active = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function updateReaderUI() {
    var visible = [];
    document.querySelectorAll(".reader-article").forEach(function (article) {
      if (article.getClientRects().length) visible.push(article);
    });
    if (!visible.length) return;
    var article = visible[0];
    var layout = article.closest(".reader-layout");
    var scope = article.closest(".single-view") || document;
    var bar = scope.querySelector("[data-reading-progress] span");
    var rect = article.getBoundingClientRect();
    var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var articleTop = rect.top + scrollY;
    var articleHeight = article.offsetHeight;
    var viewport = window.innerHeight || document.documentElement.clientHeight || 800;
    var readingStart = articleTop + Math.min(viewport * .26, 170);
    var readingEnd = Math.max(readingStart + 1, articleTop + articleHeight - viewport * .62);
    var progress = Math.max(0, Math.min(1, (scrollY - readingStart) / (readingEnd - readingStart)));
    if (bar) bar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
    var sections = article.querySelectorAll(".article-section[id]");
    var current = "";
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= Math.max(160, viewport * .34)) current = section.id;
    });
    if (current) setActiveToc(layout, current);
  }

  document.querySelectorAll(".article-toc a[data-toc]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      var href = link.getAttribute("href") || "";
      if (href.charAt(0) !== "#") return;
      var target = document.getElementById(href.slice(1));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: readerReduceMotion ? "auto" : "smooth", block: "start" });
      setActiveToc(link.closest(".reader-layout"), href.slice(1));
    });
  });

  document.querySelectorAll("[data-stackup-explorer]").forEach(function (explorer) {
    var tabs = Array.prototype.slice.call(explorer.querySelectorAll("[data-stackup-choice]"));
    var panels = Array.prototype.slice.call(explorer.querySelectorAll("[data-stackup-panel]"));
    function selectTab(key, moveFocus) {
      tabs.forEach(function (tab) {
        var chosen = tab.getAttribute("data-stackup-choice") === key;
        tab.setAttribute("aria-selected", chosen ? "true" : "false");
        tab.setAttribute("tabindex", chosen ? "0" : "-1");
        if (chosen && moveFocus) tab.focus();
      });
      panels.forEach(function (panel) { panel.hidden = panel.getAttribute("data-stackup-panel") !== key; });
      explorer.setAttribute("data-selection", key);
    }
    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () { selectTab(tab.getAttribute("data-stackup-choice"), false); });
      tab.addEventListener("keydown", function (event) {
        if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        var next = index;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        selectTab(tabs[next].getAttribute("data-stackup-choice"), true);
      });
    });
    selectTab("balanced", false);
  });

  document.querySelectorAll("[data-guide-checklist]").forEach(function (checklist) {
    var boxes = Array.prototype.slice.call(checklist.querySelectorAll("[data-guide-check]"));
    var count = checklist.querySelector("[data-guide-check-count]");
    var complete = checklist.querySelector(".guide-check-complete");
    var reset = checklist.querySelector("[data-guide-check-reset]");
    function syncChecklist() {
      var checked = boxes.filter(function (box) { return box.checked; }).length;
      if (count) count.textContent = String(checked);
      if (complete) complete.hidden = checked !== boxes.length;
      checklist.classList.toggle("is-complete", checked === boxes.length && boxes.length > 0);
    }
    boxes.forEach(function (box) { box.addEventListener("change", syncChecklist); });
    if (reset) reset.addEventListener("click", function () {
      boxes.forEach(function (box) { box.checked = false; });
      syncChecklist();
      if (boxes[0]) boxes[0].focus();
    });
    syncChecklist();
  });

  var journalFilters = Array.prototype.slice.call(document.querySelectorAll("[data-blog-filter]"));
  if (journalFilters.length) {
    var journalPosts = Array.prototype.slice.call(document.querySelectorAll("[data-blog-post]"));
    function filterJournal(key) {
      journalFilters.forEach(function (button) {
        var active = button.getAttribute("data-blog-filter") === key;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });
      var shown = 0;
      journalPosts.forEach(function (post) {
        var visible = key === "all" || post.getAttribute("data-blog-category") === key;
        post.hidden = !visible;
        if (visible) shown += 1;
      });
      document.querySelectorAll("[data-blog-visible]").forEach(function (node) { node.textContent = String(shown); });
    }
    journalFilters.forEach(function (button) {
      button.addEventListener("click", function () { filterJournal(button.getAttribute("data-blog-filter")); });
    });
    filterJournal("all");
  }

  var readerTicking = false;
  function requestReaderUpdate() {
    if (readerTicking) return;
    readerTicking = true;
    window.requestAnimationFrame(function () { readerTicking = false; updateReaderUI(); });
  }
  window.addEventListener("scroll", requestReaderUpdate, { passive: true });
  window.addEventListener("resize", requestReaderUpdate);
  window.addEventListener("hashchange", updateReaderUI);
  setTimeout(updateReaderUI, 120);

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
