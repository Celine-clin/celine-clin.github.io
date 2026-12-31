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
    if (typeof window.CELINE_REFRESH_PRICE === "function") window.CELINE_REFRESH_PRICE();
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

  /* ---------------------------------------------------------------------
     2026-12-31 · Quick Price Calculator, inquiry handoff and AI assistant
     The calculator covers basic PCB fabrication parameters only. Advanced
     processes, Gerber parsing and DFM engineering review stay in inquiry.
     --------------------------------------------------------------------- */
  var CELINE_PRICE = {
    baseRate: 0.04,
    engineeringFee: 25.00,
    layers: { "2": 1.0, "4": 2.4, "6": 4.0, "8": 6.0 },
    thickness: { "1.0": 1.0, "1.2": 1.05, "1.6": 1.1, "2.0": 1.2 },
    copper: { "1": 1.0, "2": 1.4 },
    mask: { Green: 1.0, Red: 1.1, Blue: 1.1, Black: 1.2, White: 1.3 },
    finish: { "HASL lead-free": 1.0, OSP: 1.05, ENIG: 1.3, "Hard Gold": 1.8 },
    silkscreen: { Yes: 1.0, No: 0.95 },
    quantity: { "5": 1.00, "10": 0.95, "20": 0.90, "50": 0.82, "100": 0.75, "200": 0.70, "500": 0.63 },
    lead: { "2": [3, 4], "4": [4, 5], "6": [5, 6], "8": [6, 7] }
  };

  function priceText(key, english) {
    var dictionary = I18N[currentLang];
    return dictionary && Object.prototype.hasOwnProperty.call(dictionary, key) ? dictionary[key] : english;
  }

  function priceDimensionsValid(value) {
    return typeof value === "number" && isFinite(value) && value > 0 && value <= 500;
  }

  function calculatePcbPrice(spec) {
    var area = (spec.length / 10) * (spec.width / 10);
    var factor = CELINE_PRICE.layers[spec.layers] * CELINE_PRICE.thickness[spec.thickness] *
      CELINE_PRICE.copper[spec.copper] * CELINE_PRICE.mask[spec.mask] *
      CELINE_PRICE.finish[spec.finish] * CELINE_PRICE.silkscreen[spec.silkscreen];
    var fabPerBoard = area * factor * CELINE_PRICE.baseRate;
    var fabTotal = fabPerBoard * spec.quantity * CELINE_PRICE.quantity[spec.quantity];
    var leadBase = CELINE_PRICE.lead[spec.layers];
    var maskExtra = (spec.mask === "Black" || spec.mask === "White") ? 1 : 0;
    return {
      areaCm2: area,
      total: fabTotal + CELINE_PRICE.engineeringFee,
      fabTotal: fabTotal,
      leadMin: leadBase[0] + maskExtra,
      leadMax: leadBase[1] + maskExtra,
      maskExtra: maskExtra
    };
  }

  function formatUsd(value) {
    try {
      return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
    } catch (error) {
      return "$" + value.toFixed(2);
    }
  }

  function initPriceCalculator() {
    var form = document.getElementById("pz-form");
    var root = document.getElementById("pz-calculator");
    if (!form || !root) return;
    var priceEl = document.getElementById("pz-price");
    var leadEl = document.getElementById("pz-lead");
    var summaryEl = document.getElementById("pz-summary");
    var errorEl = document.getElementById("pz-error");
    var dimError = document.getElementById("pz-dim-error");
    var sendEl = document.getElementById("pz-send");
    var lengthEl = document.getElementById("pz-length");
    var widthEl = document.getElementById("pz-width");

    function selected(name) {
      return form.querySelector('input[name="' + name + '"]:checked');
    }
    function setSelected(name, value) {
      var candidates = form.querySelectorAll('input[name="' + name + '"]');
      for (var i = 0; i < candidates.length; i++) {
        if (candidates[i].value === String(value)) { candidates[i].checked = true; return; }
      }
    }
    function readState() {
      var layer = selected("pz-layers"), thick = selected("pz-thickness"), qty = selected("pz-quantity");
      var copper = selected("pz-copper"), mask = selected("pz-mask"), finish = selected("pz-finish"), silk = selected("pz-silkscreen");
      return {
        layers: layer ? layer.value : "2",
        thickness: thick ? thick.value : "1.6",
        length: lengthEl.value.trim() === "" ? NaN : Number(lengthEl.value),
        width: widthEl.value.trim() === "" ? NaN : Number(widthEl.value),
        quantity: qty ? Number(qty.value) : 5,
        copper: copper ? copper.value : "1",
        mask: mask ? mask.value : "Green",
        finish: finish ? finish.value : "HASL lead-free",
        silkscreen: silk ? silk.value : "Yes"
      };
    }
    function leadRangeText(result) {
      return priceText("price.workingDays", "{range} working days").replace("{range}", result.leadMin + "–" + result.leadMax);
    }
    function optionLabel(name, fallback) {
      var input = selected(name);
      if (!input) return fallback;
      var span = input.parentElement ? input.parentElement.querySelector("span") : null;
      return span ? span.textContent.trim() : fallback;
    }
    function summaryText(state) {
      return optionLabel("pz-layers", state.layers + "L") + " · " + state.length + " × " + state.width + " mm · " +
        optionLabel("pz-quantity", state.quantity + " pcs") + " · " + optionLabel("pz-thickness", state.thickness + " mm") + " · " +
        optionLabel("pz-copper", state.copper + " oz") + " · " + optionLabel("pz-mask", state.mask) + " · " +
        optionLabel("pz-finish", state.finish) + " · " + priceText("price.silkscreen", "Silkscreen") + " " + optionLabel("pz-silkscreen", state.silkscreen);
    }
    function syncUrl(state) {
      if (PAGE !== "price") return;
      if (!window.history || !history.replaceState) return;
      var q = new URLSearchParams(window.location.search);
      q.set("layers", state.layers);
      q.set("thickness", Number(state.thickness).toFixed(1));
      q.set("length", String(state.length));
      q.set("width", String(state.width));
      q.set("quantity", String(state.quantity));
      q.set("copper", state.copper);
      q.set("mask", state.mask);
      q.set("finish", state.finish);
      q.set("silkscreen", state.silkscreen);
      try { history.replaceState(null, "", window.location.pathname + "?" + q.toString() + window.location.hash); } catch (error) { /* file protocol */ }
    }
    function render() {
      var state = readState();
      var lengthOk = priceDimensionsValid(state.length);
      var widthOk = priceDimensionsValid(state.width);
      var dimensionsOk = lengthOk && widthOk;
      lengthEl.setAttribute("aria-invalid", lengthOk ? "false" : "true");
      widthEl.setAttribute("aria-invalid", widthOk ? "false" : "true");
      if (dimError) dimError.hidden = dimensionsOk;
      if (errorEl) errorEl.hidden = dimensionsOk;
      if (!dimensionsOk) {
        priceEl.textContent = "—";
        leadEl.textContent = "—";
        summaryEl.textContent = priceText("price.invalidSummary", "Enter a valid board size to see your estimate.");
        sendEl.disabled = true;
        return;
      }
      var result = calculatePcbPrice(state);
      priceEl.textContent = formatUsd(result.total);
      leadEl.textContent = leadRangeText(result);
      summaryEl.textContent = summaryText(state);
      sendEl.disabled = false;
      syncUrl(state);
      return result;
    }
    function applyParams(params) {
      var layer = params.get("layers");
      if (layer && CELINE_PRICE.layers[layer]) setSelected("pz-layers", layer);
      var thick = params.get("thickness");
      if (thick !== null && thick !== undefined && thick !== "") {
        var tn = Number(thick);
        if (isFinite(tn)) { var ts = tn.toFixed(1); if (CELINE_PRICE.thickness[ts]) setSelected("pz-thickness", ts); }
      }
      var length = params.get("length"), width = params.get("width");
      if (length !== null && priceDimensionsValid(Number(length))) lengthEl.value = String(Number(length));
      if (width !== null && priceDimensionsValid(Number(width))) widthEl.value = String(Number(width));
      var quantity = params.get("quantity");
      if (quantity && CELINE_PRICE.quantity[quantity]) setSelected("pz-quantity", quantity);
      var copper = params.get("copper");
      if (copper && CELINE_PRICE.copper[copper]) setSelected("pz-copper", copper);
      var mask = params.get("mask");
      if (mask && CELINE_PRICE.mask[mask]) setSelected("pz-mask", mask);
      var finish = params.get("finish");
      if (finish && CELINE_PRICE.finish[finish]) setSelected("pz-finish", finish);
      var silk = params.get("silkscreen");
      if (silk && CELINE_PRICE.silkscreen[silk]) setSelected("pz-silkscreen", silk);
    }
    applyParams(new URLSearchParams(window.location.search));
    form.addEventListener("input", render);
    form.addEventListener("change", render);
    window.CELINE_REFRESH_PRICE = render;
    render();

    sendEl.addEventListener("click", function () {
      var state = readState();
      var result = render();
      if (!result) return;
      var params = new URLSearchParams();
      params.set("from", "price");
      params.set("layers", state.layers);
      params.set("thickness", Number(state.thickness).toFixed(1));
      params.set("length", String(state.length));
      params.set("width", String(state.width));
      params.set("quantity", String(state.quantity));
      params.set("copper", state.copper);
      params.set("mask", state.mask);
      params.set("finish", state.finish);
      params.set("silkscreen", state.silkscreen);
      params.set("est", result.total.toFixed(2));
      params.set("leadMin", String(result.leadMin));
      params.set("leadMax", String(result.leadMax));
      var sourceLang = new URLSearchParams(window.location.search).get("lang");
      if (sourceLang) params.set("lang", sourceLang);
      var target = window.CELINE_SINGLE_FILE ? ("?page=quote&" + params.toString()) : ("/quote.html?" + params.toString());
      window.location.href = target + "#project-form";
    });
  }

  function prefillInquiryFromPrice() {
    if (!form) return;
    var params = new URLSearchParams(window.location.search);
    var fromPrice = params.get("from") === "price";
    var need = params.get("need");
    if (!fromPrice && need !== "pcba" && need !== "stencil") return;

    function setSelectValue(select, value) {
      if (!select) return false;
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].value === value) { select.value = value; return true; }
      }
      return false;
    }
    if (fromPrice) {
      setSelectValue(typeInput, "pcb");
      var layers = params.get("layers");
      if (layers && /^(2|4|6|8)$/.test(layers) && layersInput) layersInput.value = layers;
      var qty = params.get("quantity");
      if (qty && /^\d+$/.test(qty) && quantityInput) quantityInput.value = qty + " pcs";
      var length = params.get("length");
      var width = params.get("width");
      if (length && width && dimensionsInput) dimensionsInput.value = length + " × " + width + " mm";
      var thickness = params.get("thickness");
      var thicknessText = "";
      if (thickness && isFinite(Number(thickness))) {
        thicknessText = Number(thickness).toFixed(1) + " mm";
        if (thicknessInput) thicknessInput.value = thicknessText;
      }
      var finish = params.get("finish") || "";
      var finishMap = { "HASL lead-free": "hasl", "OSP": "osp", "ENIG": "enig", "Hard Gold": "hard_gold" };
      if (finishMap[finish] && finishInput) finishInput.value = finishMap[finish];
      var copper = params.get("copper") || "";
      var mask = params.get("mask") || "";
      var silkscreen = params.get("silkscreen") || "";
      var estimate = params.get("est") || "";
      var leadMin = params.get("leadMin") || "";
      var leadMax = params.get("leadMax") || "";
      var marker = "[Quick Price Calculator snapshot";
      if (messageInput && messageInput.value.indexOf(marker) === -1) {
        var lines = [
          marker + " — estimate only; final quotation is subject to formal review]",
          "Layers: " + layers,
          "Board dimensions: " + length + " × " + width + " mm",
          "Quantity: " + qty + " pcs",
          "Board thickness: " + thicknessText,
          "Outer copper: " + copper + " oz",
          "Solder mask: " + mask,
          "Surface finish: " + finish,
          "Silkscreen: " + silkscreen,
          "Estimated price shown: " + (estimate ? "$" + estimate + " USD" : "not provided"),
          "Estimated production lead time: " + ((leadMin && leadMax) ? leadMin + "–" + leadMax + " working days (excluding shipping)" : "not provided"),
          "Advanced processes (gold fingers, castellations, impedance control, special materials): [add here if required]"
        ];
        var block = lines.join("\n");
        messageInput.value = messageInput.value.trim() ? messageInput.value.trim() + "\n\n" + block : block;
      }
    }
    if (need === "pcba" || need === "stencil") {
      if (need === "pcba") {
        setSelectValue(typeInput, "smt");
        if (messageInput && !messageInput.value.trim()) messageInput.value = "PCBA inquiry: [add board assembly details, BOM, quantity, testing requirements and target schedule here]";
      } else if (messageInput && !messageInput.value.trim()) {
        messageInput.value = "Stencil inquiry: [add board size, thickness, frame preference, quantity and aperture requirements here]";
      }
    }
  }

  function initChatAssistant() {
    if (document.querySelector("[data-ai-chat]")) return;
    var wrap = document.createElement("div");
    wrap.className = "ai-chat";
    wrap.setAttribute("data-ai-chat", "");
    wrap.innerHTML = '<button class="ai-chat-launcher" type="button" aria-label="Open Celine AI chat assistant" aria-expanded="false" aria-controls="ai-chat-panel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v10.5H9l-5 4V5.5Z"></path><path d="M8 10h8M8 13h5"></path></svg><span class="ai-chat-launcher-label">Chat with us</span></button>' +
      '<section class="ai-chat-panel" id="ai-chat-panel" role="dialog" aria-label="Celine AI assistant" hidden>' +
      '<header class="ai-chat-header"><div class="ai-chat-id"><span class="ai-chat-avatar" aria-hidden="true">AI</span><div><strong>Celine AI Assistant</strong><small><i></i>Online · instant answers</small></div></div><button class="ai-chat-close" type="button" aria-label="Close chat">×</button></header>' +
      '<div class="ai-chat-messages" role="log" aria-live="polite" aria-relevant="additions"><div class="ai-msg ai-msg--bot">Hello! Please let me know how I can help you today?</div></div>' +
      '<div class="ai-chat-quick" aria-label="Quick topics"><button class="ai-quick-btn" type="button" data-ai-topic="pcb">PCB</button><button class="ai-quick-btn" type="button" data-ai-topic="pcba">PCBA</button><button class="ai-quick-btn" type="button" data-ai-topic="stencil">Stencil</button></div>' +
      '<form class="ai-chat-form" novalidate><input id="ai-chat-input" type="text" aria-label="Message to Celine AI assistant" placeholder="Type your PCB specs or a question..." autocomplete="off"><button type="submit">Send</button></form>' +
      '<p class="ai-chat-note">Estimates are for guidance only. Final pricing, lead time and DFM review are confirmed by our team.</p>' +
      '</section>';
    document.body.appendChild(wrap);
    var panel = wrap.querySelector(".ai-chat-panel");
    var launcher = wrap.querySelector(".ai-chat-launcher");
    var closeButton = wrap.querySelector(".ai-chat-close");
    var messages = wrap.querySelector(".ai-chat-messages");
    var chatForm = wrap.querySelector(".ai-chat-form");
    var input = wrap.querySelector("#ai-chat-input");
    var quickButtons = wrap.querySelectorAll(".ai-quick-btn");
    var activeTopic = "";

    function openChat() {
      panel.hidden = false;
      window.requestAnimationFrame(function () { panel.classList.add("is-open"); });
      launcher.setAttribute("aria-expanded", "true");
      window.setTimeout(function () { try { input.focus(); } catch (error) { /* ignore */ } }, 180);
      messages.scrollTop = messages.scrollHeight;
    }
    function closeChat() {
      panel.classList.remove("is-open");
      launcher.setAttribute("aria-expanded", "false");
      window.setTimeout(function () { if (!panel.classList.contains("is-open")) panel.hidden = true; }, 240);
    }
    launcher.addEventListener("click", function () {
      if (panel.hidden || !panel.classList.contains("is-open")) openChat(); else closeChat();
    });
    closeButton.addEventListener("click", closeChat);
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !panel.hidden && panel.classList.contains("is-open")) closeChat();
    });

    function priceHref(query) {
      if (window.CELINE_SINGLE_FILE) return "?page=price" + (query ? "&" + query : "");
      return "/price/" + (query ? "?" + query : "");
    }
    function quoteHref(need) {
      var query = [];
      if (need) query.push("need=" + encodeURIComponent(need));
      if (currentLang !== "en") query.push("lang=" + encodeURIComponent(currentLang));
      if (window.CELINE_SINGLE_FILE) {
        return "?page=quote" + (query.length ? "&" + query.join("&") : "") + "#project-form";
      }
      return "/quote.html" + (query.length ? "?" + query.join("&") : "") + "#project-form";
    }
    function pageHref(page) {
      if (window.CELINE_SINGLE_FILE) return "?page=" + page;
      return "/" + page + ".html";
    }
    function scrollMessages() { messages.scrollTop = messages.scrollHeight; }
    function addUser(text) {
      var node = document.createElement("div");
      node.className = "ai-msg ai-msg--user";
      node.textContent = text;
      messages.appendChild(node);
      scrollMessages();
    }
    function addBot(markup) {
      var node = document.createElement("div");
      node.className = "ai-msg ai-msg--bot";
      node.innerHTML = markup;
      messages.appendChild(node);
      scrollMessages();
    }
    function cta(href, label) {
      return ' <a class="ai-msg-cta" href="' + href + '">' + label + '</a>';
    }
    function inquiryCta(label) { return cta(quoteHref("pcb"), label || "Go to inquiry form"); }

    function parsePcbSpecs(text) {
      var lower = text.toLowerCase();
      var specs = {};
      var invalid = [];
      var count = 0;
      var layerMatch = lower.match(/(\d+)\s*(?:-?\s*layers?|l\b)/);
      if (layerMatch) {
        if (CELINE_PRICE.layers[layerMatch[1]]) { specs.layers = layerMatch[1]; count++; }
        else invalid.push("layers");
      }
      var remaining = lower;
      var dim = remaining.match(/(\d+(?:\.\d+)?)\s*(mm|cm)?\s*(?:x|×|\*|by)\s*(\d+(?:\.\d+)?)\s*(mm|cm)?/);
      if (dim) {
        var length = Number(dim[1]);
        var width = Number(dim[3]);
        if (dim[2] === "cm" || dim[4] === "cm") { length *= 10; width *= 10; }
        if (priceDimensionsValid(length) && priceDimensionsValid(width)) {
          specs.length = length; specs.width = width; count += 2;
        } else invalid.push("dimensions");
        remaining = remaining.replace(dim[0], " ");
      }
      var qtyMatch = remaining.match(/(\d+)\s*(?:pcs|pc|pieces|boards|units)\b/) || remaining.match(/(?:quantity|qty)\s*[:=]?\s*(\d+)/);
      if (qtyMatch) {
        if (CELINE_PRICE.quantity[qtyMatch[1]]) { specs.quantity = Number(qtyMatch[1]); count++; }
        else invalid.push("quantity");
      }
      var thickMatch = remaining.match(/(?:thickness|thick)\s*[:=]?\s*(\d+(?:\.\d+)?)\s*mm?/) || remaining.match(/(\d+(?:\.\d+)?)\s*mm\b/);
      if (thickMatch) {
        var thickness = Number(thickMatch[1]).toFixed(1);
        if (CELINE_PRICE.thickness[thickness]) { specs.thickness = thickness; count++; }
        else invalid.push("thickness");
      }
      var copperMatch = remaining.match(/(\d+(?:\.\d+)?)\s*oz\b/) || remaining.match(/(?:copper|cu)\s*[:=]?\s*(\d+(?:\.\d+)?)/);
      if (copperMatch) {
        if (CELINE_PRICE.copper[copperMatch[1]]) { specs.copper = copperMatch[1]; count++; }
        else invalid.push("copper");
      }
      var maskMatch = lower.match(/\b(green|red|blue|black|white)\s+(?:solder\s+)?mask\b/) || lower.match(/\b(?:solder\s+)?mask\b[^.]{0,16}?\b(green|red|blue|black|white)\b/);
      if (!maskMatch) {
        var colorOnly = lower.replace(/\b(?:white\s+)?silkscreen\b/g, " ").replace(/\bsilk\b/g, " ");
        maskMatch = colorOnly.match(/\b(green|red|blue|black|white)\b/);
      }
      if (maskMatch) {
        var color = maskMatch[1].charAt(0).toUpperCase() + maskMatch[1].slice(1);
        if (CELINE_PRICE.mask[color]) { specs.mask = color; count++; } else invalid.push("mask");
      }
      var finishMatch = lower.match(/hard\s*gold|\benig\b|\bosp\b|\bhasl(?:\s*lead[-\s]*free)?\b/);
      if (finishMatch) {
        var finishText = finishMatch[0];
        var normalizedFinish = finishText.indexOf("hard") === 0 ? "Hard Gold" : finishText === "enig" ? "ENIG" : finishText === "osp" ? "OSP" : "HASL lead-free";
        specs.finish = normalizedFinish; count++;
      }
      var silkMatch = lower.match(/\b(no|without)\s+(?:white\s+)?silk(?:screen)?\b/) || lower.match(/\b(yes|with)\s+(?:white\s+)?silk(?:screen)?\b/) || lower.match(/silk(?:screen)?\s*[:=]?\s*(yes|no)\b/);
      if (silkMatch) {
        var silkValue = silkMatch[1];
        specs.silkscreen = (silkValue === "no" || silkValue === "without") ? "No" : "Yes";
        count++;
      }
      return { specs: specs, invalid: invalid, count: count };
    }

    function specQuery(parsed) {
      var s = parsed.specs;
      var complete = {
        layers: s.layers || "2", thickness: s.thickness || "1.6", length: s.length || 100, width: s.width || 100,
        quantity: s.quantity || 5, copper: s.copper || "1", mask: s.mask || "Green", finish: s.finish || "HASL lead-free", silkscreen: s.silkscreen || "Yes"
      };
      var q = new URLSearchParams();
      Object.keys(complete).forEach(function (key) { q.set(key, String(complete[key])); });
      return { query: q.toString(), state: complete };
    }

    function navigateToCalculator(parsed) {
      var prepared = specQuery(parsed);
      var s = prepared.state;
      addBot("Got it — I’m opening the Quick Price Calculator with your specs: <strong>" + s.layers + "L, " + s.length + " × " + s.width + " mm, " + s.quantity + " pcs" +
        (parsed.specs.finish ? ", " + s.finish : "") + (parsed.specs.mask ? ", " + s.mask + " mask" : "") + "</strong>. You can adjust anything there." +
        cta(priceHref(prepared.query), "Open calculator now"));
      window.setTimeout(function () {
        if (window.CELINE_SINGLE_FILE) window.location.href = "?page=price&" + prepared.query;
        else window.location.href = priceHref(prepared.query);
      }, 650);
    }

    function explainInvalid(parsed) {
      var notes = [];
      if (parsed.invalid.indexOf("quantity") !== -1) notes.push("the calculator offers 5, 10, 20, 50, 100, 200 or 500 pcs");
      if (parsed.invalid.indexOf("thickness") !== -1) notes.push("thickness choices are 1.0, 1.2, 1.6 or 2.0 mm");
      if (parsed.invalid.indexOf("layers") !== -1) notes.push("the online estimate covers 2, 4, 6 or 8 layers");
      if (parsed.invalid.indexOf("dimensions") !== -1) notes.push("each dimension must be greater than 0 and no more than 500 mm");
      addBot("I couldn’t apply that value because " + notes.join("; ") + ". Send me the corrected spec, or use the calculator directly." + cta(priceHref(""), "Open Quick Price Calculator"));
    }

    function answerLeadTime(parsed) {
      var s = parsed && parsed.specs ? parsed.specs : {};
      var extra = (s.mask === "Black" || s.mask === "White") ? 1 : 0;
      if (s.layers) {
        var base = CELINE_PRICE.lead[s.layers];
        addBot("For a <strong>" + s.layers + "-layer PCB</strong>, the estimated production lead time is <strong>" + (base[0] + extra) + "–" + (base[1] + extra) +
          " working days</strong>" + (extra ? " (includes +1 working day for " + s.mask.toLowerCase() + " solder mask)" : "") +
          ". This is production time only and excludes shipping, customs and engineering questions. Final timing is confirmed after file review." + cta(priceHref(""), "Check price and lead time"));
      } else {
        addBot("Production lead time depends mainly on layer count: <strong>2L: 3–4, 4L: 4–5, 6L: 5–6, 8L: 6–7 working days.</strong> Black or White solder mask adds 1 working day; shipping and customs are excluded. Tell me your layer count and I can be more specific." + cta(priceHref(""), "Open Quick Price Calculator"));
      }
    }

    function answerPcba() {
      addBot("Our PCBA support covers component sourcing, SMT assembly, through-hole / DIP, testing and box build. For a useful quote, share your <strong>BOM, Gerber or assembly files, quantity, assembly notes, testing expectations and target schedule</strong>. Assembly and component questions are reviewed by our team rather than estimated by this chat." + cta(quoteHref("pcba"), "Go to PCBA inquiry form"));
    }
    function answerStencil() {
      addBot("We can quote SMT solder-paste stencils. Please share the <strong>board dimensions, stencil thickness or frame preference, quantity and aperture / paste data</strong>. Stencils are priced after review, not by the PCB calculator." + cta(quoteHref("stencil"), "Go to stencil inquiry form"));
    }

    function handleFreeText(text) {
      var lower = text.toLowerCase();
      var parsed = parsePcbSpecs(text);
      if (/\b(gerber|dfm|design review|engineering review|parse|upload)\b/.test(lower) && /(can you|do you|could you|check|review|open|parse|upload|my file|my gerber)/.test(lower)) {
        addBot("I can’t open, parse or review Gerber files, BOMs or design files here, and this chat does not perform DFM engineering review. Please send the files through the inquiry form so our engineers can review them and confirm the quotation." + inquiryCta());
        return;
      }
      if (activeTopic === "pcb") {
        if (parsed.invalid.length) { explainInvalid(parsed); return; }
        if (parsed.count > 0) { navigateToCalculator(parsed); return; }
        addBot("Please send your PCB specs in one line, for example: <em>“4 layer, 100 × 80 mm, 50 pcs, 1.6 mm, 2 oz copper, black mask, ENIG, no silkscreen.”</em> I’ll fill the calculator for you." + cta(priceHref(""), "Open Quick Price Calculator"));
        return;
      }
      if (activeTopic === "pcba") { answerPcba(); return; }
      if (activeTopic === "stencil") { answerStencil(); return; }
      if (/\b(pcba|assembly|smt|\bdip\b|box build|component sourcing)\b/.test(lower)) { answerPcba(); return; }
      if (/\bstencil\b/.test(lower)) { answerStencil(); return; }
      if (/\b(human|person|sales|representative|contact|email|talk to someone)\b/.test(lower)) {
        addBot("You can reach our team through the inquiry form or by email at <strong>3435552427@qq.com</strong>. Include your drawings or requirements and the team will follow up with a formal response." + inquiryCta("Contact our team"));
        return;
      }
      if (/(lead\s*time|how long|turnaround|working days|production time|delivery time)/.test(lower)) { answerLeadTime(parsed); return; }
      if (/\b(payment|pay|deposit|invoice|bank|terms)\b/.test(lower)) {
        addBot("Payment terms, deposit, currency and accepted payment methods are stated in your formal quotation and order confirmation. I can’t confirm special credit or payment arrangements in chat — please send the project details through the inquiry form." + inquiryCta());
        return;
      }
      if (/\b(shipping|freight|packaging|tracking|logistics|customs)\b/.test(lower)) {
        addBot("Production lead time excludes shipping, customs and local delivery. Packaging, freight terms and tracking are confirmed with your quotation or order. You can review the general process on our shipping page." + cta(pageHref("shipping"), "Shipping & Delivery"));
        return;
      }
      if (/\b(quality|testing|inspection|aoi|x-ray|ict|fct|warranty)\b/.test(lower)) {
        addBot("Inspection and testing needs depend on the board and your requirements — for example AOI, X-ray, electrical testing or functional testing. Please include your test expectations in the inquiry so our team can confirm what is included." + cta(pageHref("quality"), "Quality overview") + cta(quoteHref("pcb"), "Send inquiry"));
        return;
      }
      if (/\b(moq|minimum|quantity|quantities)\b/.test(lower)) {
        addBot("The Quick Price Calculator supports quantities of 5, 10, 20, 50, 100, 200 and 500 pcs. For other quantities or a production program, send the requirement through the inquiry form." + cta(priceHref(""), "Open Quick Price Calculator") + inquiryCta());
        return;
      }
      if (/\b(surface finish|finish|finishes|eni[kg]|hasl|osp|hard gold)\b/.test(lower)) {
        addBot("The online calculator includes HASL lead-free, OSP, ENIG and Hard Gold. For other finishes or a recommendation for your application, share the board details and our team will confirm the finish in the quotation." + cta(priceHref(""), "Try the calculator") + inquiryCta());
        return;
      }
      if (/\b(layers?|layer count|stackup|hdi|rigid|flex|capabilities|manufactur|fr-?4|material|copper|mask|process)\b/.test(lower)) {
        addBot("Celine supports PCB fabrication, component sourcing, SMT, DIP, testing and box build. The self-service estimate covers 2, 4, 6 and 8 layers; advanced stack-ups, HDI, flex or rigid-flex and special materials need engineering review. Send the details or files through the inquiry form for a confirmed approach." + cta(pageHref("capabilities"), "View capabilities") + inquiryCta());
        return;
      }
      var priceIntent = /\b(price|pricing|cost|how much|quote|estimate|budget)\b/.test(lower);
      if (activeTopic === "" && parsed.count >= 2 && (priceIntent || parsed.count >= 3)) {
        if (parsed.invalid.length) { explainInvalid(parsed); return; }
        navigateToCalculator(parsed);
        return;
      }
      if (priceIntent) {
        addBot("The Quick Price Calculator gives an instant planning estimate from layers, size, quantity, copper, mask, finish and silkscreen. It is an estimate only — final quotation is subject to formal review. Tell me the specs or open the calculator." + cta(priceHref(""), "Open Quick Price Calculator"));
        return;
      }
      addBot("I can help with PCB, PCBA and stencil basics, production lead times, and quick price estimates. For a complex stack-up or a firm quotation, send your files and requirements through the inquiry form and our team will review them." + inquiryCta() + cta(priceHref(""), "Try the calculator"));
    }

    quickButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var topic = button.getAttribute("data-ai-topic");
        activeTopic = topic;
        addUser(button.textContent.trim());
        if (topic === "pcb") {
          addBot("Great — let’s estimate your PCB. Tell me the <strong>layer count</strong>, <strong>board size in mm</strong> and <strong>quantity</strong>. You can also include thickness, copper, solder mask, surface finish and silkscreen.<br><br>For example: <em>“4 layer, 100 × 80 mm, 50 pcs, 1.6 mm, 2 oz copper, black mask, ENIG, no silkscreen.”</em><br><br>I’ll open the Quick Price Calculator with those values filled in." + cta(priceHref(""), "Or open the calculator"));
        } else if (topic === "pcba") {
          answerPcba();
        } else {
          answerStencil();
        }
      });
    });
    chatForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var text = input.value.trim();
      if (!text) return;
      input.value = "";
      addUser(text);
      handleFreeText(text);
    });
  }

  initPriceCalculator();
  prefillInquiryFromPrice();
  initChatAssistant();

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
