/* ================================================================
   PRESENTACIÓN INTERACTIVA
   Diseño Responsive · Posicionamiento · Variables CSS
   Archivo: script.js
================================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const totalSlides = slides.length;

  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const dotRow = document.getElementById("dotRow");
  const slideCounter = document.getElementById("slideCounter");
  const progressFill = document.getElementById("progressFill");

  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeDemoSwitch = document.getElementById("themeDemoSwitch");
  const themeDemoContainer = document.getElementById("themeDemoContainer");

  let currentSlide = 0;

  /* ================================================================
     1. NAVEGACIÓN DE DIAPOSITIVAS
  ================================================================ */
  function createDots() {
    if (!dotRow) return;

    dotRow.innerHTML = "";

    slides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.className = "dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `Ir a la diapositiva ${index + 1}`);
      dot.addEventListener("click", () => goToSlide(index));
      dotRow.appendChild(dot);
    });
  }

  function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;

    slides[currentSlide].classList.remove("active");
    currentSlide = index;
    slides[currentSlide].classList.add("active");

    updateNavigation();
  }

  function updateNavigation() {
    if (slideCounter) {
      slideCounter.textContent = `${currentSlide + 1} / ${totalSlides}`;
    }

    if (progressFill) {
      const progress = ((currentSlide + 1) / totalSlides) * 100;
      progressFill.style.width = `${progress}%`;
    }

    if (prevBtn) prevBtn.disabled = currentSlide === 0;
    if (nextBtn) nextBtn.disabled = currentSlide === totalSlides - 1;

    const dots = Array.from(document.querySelectorAll(".dot"));
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentSlide);
    });

    const activeSlide = slides[currentSlide];
    if (activeSlide) activeSlide.scrollTop = 0;
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => goToSlide(currentSlide + 1));
  }

  document.addEventListener("keydown", (event) => {
    const editableTags = ["INPUT", "TEXTAREA", "SELECT"];
    const isEditingText =
      editableTags.includes(document.activeElement.tagName) ||
      document.activeElement.isContentEditable;

    if (isEditingText) return;

    if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
      event.preventDefault();
      goToSlide(currentSlide + 1);
    }

    if (event.key === "ArrowLeft" || event.key === "PageUp") {
      event.preventDefault();
      goToSlide(currentSlide - 1);
    }

    if (event.key === "Home") {
      event.preventDefault();
      goToSlide(0);
    }

    if (event.key === "End") {
      event.preventDefault();
      goToSlide(totalSlides - 1);
    }
  });

  /* ================================================================
     2. TEMA CLARO / OSCURO
  ================================================================ */
  function applyTheme(theme) {
    const isDark = theme === "dark";

    document.body.classList.toggle("theme-dark", isDark);
    document.body.classList.toggle("theme-light", !isDark);

    if (themeIcon) themeIcon.textContent = isDark ? "☀️" : "🌙";

    localStorage.setItem("presentation-theme", theme);
  }

  function toggleTheme() {
    const isDark = document.body.classList.contains("theme-dark");
    applyTheme(isDark ? "light" : "dark");
  }

  const savedTheme = localStorage.getItem("presentation-theme");
  applyTheme(savedTheme || "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }

  if (themeDemoSwitch && themeDemoContainer) {
    themeDemoSwitch.addEventListener("change", () => {
      themeDemoContainer.classList.toggle("demo-dark", themeDemoSwitch.checked);
    });
  }

  /* ================================================================
     3. DEMO MEDIA QUERIES
  ================================================================ */
  const mqSlider = document.getElementById("mqSlider");
  const mqValue = document.getElementById("mqValue");
  const mqBox = document.getElementById("mqBox");
  const mqBody = document.getElementById("mqBody");
  const mqSide = document.getElementById("mqSide");
  const mqTag = document.getElementById("mqTag");

  function updateMediaQueryDemo() {
    if (!mqSlider || !mqValue || !mqBox || !mqBody || !mqSide || !mqTag) return;

    const width = Number(mqSlider.value);
    mqValue.textContent = `${width}px`;
    mqBox.style.width = `${width}px`;

    if (width < 480) {
      mqBody.style.flexDirection = "column";
      mqSide.style.display = "none";
      mqTag.textContent = "📱 Móvil pequeño (< 480px)";
      mqBox.style.borderColor = "#2563eb";
    } else if (width < 768) {
      mqBody.style.flexDirection = "column";
      mqSide.style.display = "block";
      mqSide.style.width = "100%";
      mqTag.textContent = "📱 Móvil grande (480–767px)";
      mqBox.style.borderColor = "#0ea5e9";
    } else {
      mqBody.style.flexDirection = "row";
      mqSide.style.display = "block";
      mqSide.style.width = "32%";
      mqTag.textContent = "📟 Tablet / Desktop (≥ 768px)";
      mqBox.style.borderColor = "#22c55e";
    }
  }

  if (mqSlider) {
    mqSlider.addEventListener("input", updateMediaQueryDemo);
    updateMediaQueryDemo();
  }

  /* ================================================================
     4. DEMO clamp()
  ================================================================ */
  const clampSlider = document.getElementById("clampSlider");
  const clampTitle = document.getElementById("clampTitle");

  function updateClampDemo() {
    if (!clampSlider || !clampTitle) return;

    const width = Number(clampSlider.value);
    const min = 24;
    const max = 48;
    const ideal = width * 0.05;
    const size = Math.max(min, Math.min(ideal, max));

    clampTitle.style.fontSize = `${size}px`;
    clampTitle.textContent = `Título Fluido · ${width}px`;
  }

  if (clampSlider) {
    clampSlider.addEventListener("input", updateClampDemo);
    updateClampDemo();
  }

  /* ================================================================
     5. TABS DE POSITION
  ================================================================ */
  const positionTabs = Array.from(document.querySelectorAll(".ptab"));
  const positionPanels = Array.from(document.querySelectorAll(".pos-panel"));

  positionTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selectedPosition = tab.dataset.pos;

      positionTabs.forEach((btn) => btn.classList.remove("active"));
      positionPanels.forEach((panel) => panel.classList.remove("active"));

      tab.classList.add("active");

      const targetPanel = document.getElementById(`pos-${selectedPosition}`);
      if (targetPanel) targetPanel.classList.add("active");
    });
  });

  /* ================================================================
     6. DEMO z-index
  ================================================================ */
  const zControls = [
    {
      input: document.getElementById("zA"),
      label: document.getElementById("zAVal"),
      layer: document.getElementById("zLayer1")
    },
    {
      input: document.getElementById("zB"),
      label: document.getElementById("zBVal"),
      layer: document.getElementById("zLayer2")
    },
    {
      input: document.getElementById("zC"),
      label: document.getElementById("zCVal"),
      layer: document.getElementById("zLayer3")
    }
  ];

  function updateZIndex(control) {
    if (!control.input || !control.label || !control.layer) return;

    const value = control.input.value;
    control.label.textContent = value;
    control.layer.style.zIndex = value;

    const valueLabel = control.layer.querySelector(".z-val");
    if (valueLabel) valueLabel.textContent = value;
  }

  zControls.forEach((control) => {
    if (control.input) {
      control.input.addEventListener("input", () => updateZIndex(control));
      updateZIndex(control);
    }
  });

  /* ================================================================
     7. DEMO VARIABLES CSS
  ================================================================ */
  const varDemo = document.getElementById("varDemo");
  const colorPrimario = document.getElementById("colorPrimario");
  const colorFondo = document.getElementById("colorFondo");
  const espacioBase = document.getElementById("espacioBase");
  const espacioVal = document.getElementById("espacioVal");

  function updateVariableDemo() {
    if (!varDemo) return;

    if (colorPrimario) {
      varDemo.style.setProperty("--demo-primary", colorPrimario.value);
    }

    if (colorFondo) {
      varDemo.style.setProperty("--demo-bg", colorFondo.value);
    }

    if (espacioBase) {
      const spacing = `${espacioBase.value}px`;
      varDemo.style.setProperty("--demo-space", spacing);
      if (espacioVal) espacioVal.textContent = spacing;
    }
  }

  [colorPrimario, colorFondo, espacioBase].forEach((control) => {
    if (control) {
      control.addEventListener("input", updateVariableDemo);
    }
  });

  updateVariableDemo();

  /* ================================================================
     8. DEMO VARIABLES CON BREAKPOINTS
  ================================================================ */
  const bsimButtons = Array.from(document.querySelectorAll(".bsim-btn"));
  const bsimPreview = document.getElementById("bsimPreview");
  const bsimTitle = document.getElementById("bsimTitle");
  const bsimCard = document.getElementById("bsimCard");
  const bsimValues = document.getElementById("bsimValues");

  const breakpointConfig = {
    mobile: {
      width: "260px",
      titleSize: "1.5rem",
      padding: ".75rem",
      values: "--fs-titulo: 1.5rem | --espacio-base: 0.75rem"
    },
    tablet: {
      width: "420px",
      titleSize: "2rem",
      padding: "1rem",
      values: "--fs-titulo: 2rem | --espacio-base: 1rem"
    },
    desktop: {
      width: "100%",
      titleSize: "2.5rem",
      padding: "1.5rem",
      values: "--fs-titulo: 2.5rem | --espacio-base: 1.5rem"
    }
  };

  function applyBreakpointSimulation(type) {
    const config = breakpointConfig[type];
    if (!config || !bsimPreview || !bsimTitle || !bsimCard || !bsimValues) return;

    bsimPreview.style.maxWidth = config.width;
    bsimPreview.style.marginInline = "auto";
    bsimTitle.style.fontSize = config.titleSize;
    bsimCard.style.padding = config.padding;
    bsimValues.innerHTML = `<code>${config.values}</code>`;

    bsimButtons.forEach((button) => {
      button.classList.toggle("active", button.dataset.bp === type);
    });
  }

  bsimButtons.forEach((button) => {
    button.addEventListener("click", () => applyBreakpointSimulation(button.dataset.bp));
  });

  applyBreakpointSimulation("mobile");

  /* ================================================================
     9. INICIALIZACIÓN
  ================================================================ */
  createDots();
  updateNavigation();
});
