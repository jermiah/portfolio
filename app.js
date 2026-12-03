const root = document.body.dataset.root || "";
const current = document.body.dataset.page || "home";
const calendlyUrl = "https://calendly.com/jermiah-quicksort/engineering-the-innovation-with-jerry";

document.head.insertAdjacentHTML("beforeend", `<link rel="icon" type="image/svg+xml" href="${root}assets/jj-signature.svg">`);

const pages = [
  ["home", "Home", ""],
  ["booking", "Build", "booking/"],
  ["journey", "Story", "journey/"],
  ["mentorship", "Community", "mentorship/"],
  ["events", "Events", "events/"],
  ["books", "Ventures", "books/"],
  ["media", "Work", "media/"],
  ["blogs", "Blog", "blogs/"],
  ["career", "Collaborate", "career/"],
];

const link = (path = "") => `${root}${path}`;

document.querySelector("[data-site-header]").innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <a class="brand" href="${link()}"><span class="brand-mark" aria-hidden="true"><img src="${root}assets/jj-signature.svg" alt=""></span><span>Jermiah Jerome</span></a>
    <nav class="nav" id="site-nav" aria-label="Primary navigation">
      <ul>${pages.map(([id, label, path]) => `<li><a href="${link(path)}" ${id === current ? 'aria-current="page"' : ""}>${label}</a></li>`).join("")}</ul>
    </nav>
    <div class="header-actions">
      <div class="social-links" aria-label="Social profiles">
        <a class="social-link social-link--github" href="https://github.com/jermiah" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .75a11.25 11.25 0 0 0-3.558 21.923c.563.104.768-.244.768-.542 0-.267-.01-.975-.015-1.913-3.13.68-3.79-1.508-3.79-1.508-.512-1.3-1.25-1.646-1.25-1.646-1.022-.699.077-.685.077-.685 1.13.08 1.725 1.16 1.725 1.16 1.005 1.723 2.637 1.225 3.279.937.102-.728.393-1.225.715-1.507-2.499-.284-5.126-1.25-5.126-5.565 0-1.23.44-2.234 1.16-3.022-.116-.284-.503-1.43.11-2.98 0 0 .945-.303 3.094 1.155A10.79 10.79 0 0 1 12 6.178c.956.005 1.918.13 2.817.379 2.148-1.458 3.091-1.155 3.091-1.155.615 1.55.228 2.696.112 2.98.722.788 1.158 1.792 1.158 3.022 0 4.326-2.631 5.278-5.138 5.557.404.35.766 1.042.766 2.1 0 1.517-.014 2.741-.014 3.113 0 .301.203.652.774.541A11.252 11.252 0 0 0 12 .75Z"></path></svg></a>
        <a class="social-link" href="https://www.instagram.com/voices_of_jerry?stkn=MTAyNjhtdXg2OXZzNA%3D%3D&amp;utm_source=qr" target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle class="social-fill" cx="17.5" cy="6.5" r="1"></circle></svg></a>
        <a class="social-link social-link--x" href="https://x.com/jermiahjerome22" target="_blank" rel="noreferrer" aria-label="X" title="X">X</a>
        <a class="social-link" href="https://www.linkedin.com/in/jermiah-jerome/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="9" width="3.5" height="11"></rect><circle class="social-fill" cx="5.75" cy="5.7" r="1.9"></circle><path d="M11 20V9h3.4v1.6c1-1.3 2.2-2 3.8-2 2.8 0 4.2 1.9 4.2 5.2V20H19v-5.7c0-1.7-.6-2.7-2-2.7-1.6 0-2.5 1.1-2.5 3.2V20z"></path></svg></a>
      </div>
      <a class="header-cta" href="${calendlyUrl}" target="_blank" rel="noreferrer">Start a conversation</a>
    </div>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">☰</button>
  </header>`;

document.querySelector("[data-site-footer]").innerHTML = `
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div><div class="footer-name">JERMIAH<br>JEROME</div></div>
        <div><p class="kicker">Explore</p><ul class="footer-links">${pages.slice(1).map(([, label, path]) => `<li><a href="${link(path)}">${label}</a></li>`).join("")}</ul></div>
        <div><p class="kicker">Connect</p><ul class="footer-links"><li><a href="mailto:jermiah.jerome96@gmail.com">Email</a></li><li><a href="https://www.linkedin.com/in/jermiah-jerome/" target="_blank" rel="noreferrer">LinkedIn</a></li><li><a href="https://github.com/jermiah" target="_blank" rel="noreferrer">GitHub</a></li><li><a href="https://www.innoveric.com" target="_blank" rel="noreferrer">Innoveric</a></li><li><a href="https://www.yourvatconsultant.com/" target="_blank" rel="noreferrer">Your VAT Consultant</a></li><li><a href="https://www.quicksort.fr/" target="_blank" rel="noreferrer">QuickSort</a></li></ul></div>
      </div>
      <div class="footer-bottom"><span>© <span data-year></span> Jermiah Jerome</span><span>Reasoning into action.</span></div>
    </div>
  </footer>`;

document.querySelector("[data-year]").textContent = new Date().getFullYear();

const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "×" : "☰";
});

document.querySelectorAll("[data-demo-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = form.querySelector(".form-status");
    status.textContent = "Thanks — your note is ready. Email Jermiah directly to make sure it reaches him.";
    form.reset();
  });
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const loader = document.querySelector(".site-loader");
if (loader && !reducedMotion) {
  const count = loader.querySelector(".loader-count");
  const line = loader.querySelector(".loader-line");
  let progress = 0;
  const loadTimer = window.setInterval(() => {
    progress = Math.min(100, progress + Math.max(1, Math.round((100 - progress) * .16)));
    count.textContent = String(progress).padStart(2, "0");
    line.style.width = `${progress}%`;
    if (progress === 100) {
      window.clearInterval(loadTimer);
      window.setTimeout(() => loader.classList.add("is-finished"), 180);
      window.setTimeout(() => loader.remove(), 1150);
    }
  }, 45);
} else if (loader) {
  loader.remove();
}

let rotatingWord = document.querySelector("[data-rotating-word]");
if (rotatingWord && !reducedMotion) {
  const words = ["AGENTIC BUILDER", "VOICE INTO ACTION", "HUMANS + AGENTS"];
  let wordIndex = 0;
  rotatingWord.classList.add("word-drop");
  window.setInterval(() => {
    wordIndex = (wordIndex + 1) % words.length;
    rotatingWord.classList.remove("word-drop");
    rotatingWord.textContent = words[wordIndex];
    void rotatingWord.offsetWidth;
    rotatingWord.classList.add("word-drop");
  }, 2500);
}

const animateCount = (node) => {
  const target = Number(node.dataset.count || 0);
  const suffix = node.dataset.suffix || "";
  const duration = 1400;
  const start = performance.now();
  const tick = (now) => {
    const ratio = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - ratio, 4);
    node.textContent = `${Math.round(target * eased)}${suffix}`;
    if (ratio < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

window.setTimeout(() => document.querySelectorAll("[data-count]").forEach(animateCount), reducedMotion ? 0 : 1700);

const revealTargets = document.querySelectorAll("[data-reveal], [data-image-reveal]");
if (reducedMotion) {
  revealTargets.forEach((node) => node.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: .01, rootMargin: "25% 0px 25%" });
  revealTargets.forEach((node) => revealObserver.observe(node));
}

const scrollProgress = document.querySelector(".scroll-progress");
const parallaxNodes = [...document.querySelectorAll("[data-parallax]")];
const obsessionTrack = document.querySelector(".obsession-track");
let ticking = false;
const updateMotion = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  if (scrollProgress) scrollProgress.style.width = `${ratio * 100}%`;
  if (!reducedMotion) {
    revealTargets.forEach((node) => {
      if (!node.classList.contains("is-visible") && node.getBoundingClientRect().top < window.innerHeight * 1.4) {
        node.classList.add("is-visible");
      }
    });
    parallaxNodes.forEach((node) => {
      const speed = Number(node.dataset.parallax || 0);
      const rect = node.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed;
      node.style.setProperty("--parallax-y", `${offset.toFixed(1)}px`);
    });
    if (obsessionTrack) obsessionTrack.style.setProperty("--marquee-x", `${-10 - ratio * 36}vw`);
  }
  ticking = false;
};
window.addEventListener("scroll", () => {
  if (!ticking) { ticking = true; requestAnimationFrame(updateMotion); }
}, { passive: true });
updateMotion();

if (!reducedMotion && window.matchMedia("(pointer:fine)").matches) {
  document.querySelectorAll(".magnetic").forEach((node) => {
    node.addEventListener("pointermove", (event) => {
      const rect = node.getBoundingClientRect();
      node.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * .12}px, ${(event.clientY - rect.top - rect.height / 2) * .18}px)`;
    });
    node.addEventListener("pointerleave", () => { node.style.transform = ""; });
  });

  document.querySelectorAll(".tilt-card").forEach((node) => {
    const base = node.classList.contains("poster--tall") ? -2 : node.classList.contains("poster--wide") ? 1 : -1;
    node.addEventListener("pointermove", (event) => {
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      node.style.transform = `rotate(${base}deg) rotateX(${-y * 6}deg) rotateY(${x * 7}deg) translateY(-6px)`;
    });
    node.addEventListener("pointerleave", () => { node.style.transform = `rotate(${base}deg)`; });
  });
}

document.querySelectorAll("[data-events-wheel]").forEach((section) => {
  const stage = section.querySelector("[data-events-wheel-stage]");
  const core = section.querySelector("[data-events-wheel-core]");
  const cards = [...section.querySelectorAll(".events-wheel__card")];
  const label = section.querySelector("[data-events-wheel-label]");
  const title = section.querySelector("[data-events-wheel-title]");
  const index = section.querySelector("[data-events-wheel-index]");
  if (!stage || !core || !cards.length || !label || !title || !index) return;

  const count = cards.length;
  const last = count - 1;
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
  const lerp = (from, to, amount) => from + (to - from) * amount;
  const rad = (degrees) => degrees * Math.PI / 180;
  const bowAt = (degrees, bow) => -bow * (1 - Math.cos(rad(degrees)));
  const step = 40;
  const cull = 1.6;
  let turn = 0;
  let target = 0;
  let active = 0;
  let settling = 0;
  let pointerY = null;
  let pointerId = null;
  let pointerTravel = 0;
  let suppressClick = false;
  let metrics = null;

  const indexButtons = cards.map((card, cardIndex) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = card.dataset.short || card.dataset.title;
    button.setAttribute("aria-label", `Show ${card.dataset.title}`);
    button.addEventListener("click", () => { target = cardIndex + 1; });
    item.append(button);
    index.append(item);
    card.id = `hosted-event-${cardIndex}`;
    card.setAttribute("aria-selected", String(cardIndex === 0));
    return button;
  });

  const measure = () => {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const narrow = width < 700;
    const cardMaxWidth = narrow ? .72 : .34;
    const cardHeightRatio = narrow ? .32 : .38;
    const cardWidth = Math.min(height * cardHeightRatio * 1.9, width * cardMaxWidth);
    const cardHeight = cardWidth / 1.9;
    const ringRadius = cardHeight * 1.25;
    const ringScale = count
      ? clamp((((2 * Math.PI * ringRadius) / count) * .82) / (cardWidth || 1), .16, 1)
      : 1;
    metrics = {
      cardWidth,
      cardHeight,
      ringRadius,
      ringScale,
      drumRadius: cardHeight * 2.22,
      bow: cardHeight * 1.82,
      depth: cardHeight * 2.7,
    };
    stage.style.perspective = `${metrics.depth}px`;
    cards.forEach((card) => {
      card.style.width = `${cardWidth}px`;
      card.style.height = `${cardHeight}px`;
      card.style.marginLeft = `${-cardWidth / 2}px`;
      card.style.marginTop = `${-cardHeight / 2}px`;
    });
  };

  const setActive = (next) => {
    if (next === active) return;
    active = next;
    title.textContent = cards[active].dataset.title;
    stage.setAttribute("aria-activedescendant", cards[active].id);
    cards.forEach((card, cardIndex) => card.setAttribute("aria-selected", String(cardIndex === active)));
    indexButtons.forEach((button, buttonIndex) => button.setAttribute("aria-current", String(buttonIndex === active)));
  };

  const draw = () => {
    if (metrics) {
      const gap = target - turn;
      turn = Math.abs(gap) < .0005 ? target : turn + gap * (reducedMotion ? 1 : .12);
      const transition = clamp(turn, 0, 1);
      const position = Math.max(0, turn - 1);
      core.style.transform = `translateZ(${-transition * metrics.drumRadius}px)`;

      cards.forEach((card, cardIndex) => {
        const distance = cardIndex - position;
        const ringDegrees = distance * (360 / count);
        const drumDegrees = distance * step;
        card.style.transform =
          `translateX(${transition * bowAt(drumDegrees, metrics.bow)}px)` +
          ` rotateZ(${(1 - transition) * ringDegrees}deg)` +
          ` translateY(${-(1 - transition) * metrics.ringRadius}px)` +
          ` rotateX(${transition * drumDegrees}deg)` +
          ` translateZ(${transition * metrics.drumRadius}px)`;
        card.style.opacity = transition > .5 && Math.abs(distance) > cull ? "0" : "1";
        card.style.pointerEvents = transition > .5 && Math.abs(distance) > cull ? "none" : "auto";
        card.style.zIndex = String(Math.round(100 - Math.abs(distance) * 2));
        card.firstElementChild.style.transform = `scale(${lerp(metrics.ringScale, 1, transition)})`;
      });

      label.style.opacity = String(1 - transition);
      title.style.opacity = String(transition);
      setActive(clamp(Math.round(position), 0, last));
    }
    requestAnimationFrame(draw);
  };

  const moveTo = (next) => { target = clamp(next, 0, last + 1); };
  const settle = () => {
    window.clearTimeout(settling);
    settling = window.setTimeout(() => moveTo(Math.round(target)), 140);
  };

  stage.addEventListener("wheel", (event) => {
    const next = target + event.deltaY / 900;
    if (next > 0 && next < last + 1) event.preventDefault();
    moveTo(next);
    settle();
  }, { passive: false });

  stage.addEventListener("pointerdown", (event) => {
    pointerY = event.clientY;
    pointerId = event.pointerId;
    pointerTravel = 0;
    suppressClick = false;
  });
  stage.addEventListener("pointermove", (event) => {
    if (pointerY === null) return;
    const delta = pointerY - event.clientY;
    pointerTravel += Math.abs(delta);
    if (pointerTravel > 8 && pointerId !== null && !stage.hasPointerCapture(pointerId)) {
      stage.setPointerCapture(pointerId);
    }
    moveTo(target + delta / 420);
    pointerY = event.clientY;
  });
  stage.addEventListener("pointerup", () => {
    if (pointerId !== null && stage.hasPointerCapture(pointerId)) stage.releasePointerCapture(pointerId);
    pointerY = null;
    pointerId = null;
    suppressClick = pointerTravel > 8;
    if (target > 1) moveTo(Math.round(target));
    window.setTimeout(() => { suppressClick = false; }, 0);
  });
  stage.addEventListener("click", (event) => {
    if (!suppressClick) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  stage.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    moveTo(Math.round(target) + (event.key === "ArrowDown" ? 1 : -1));
    event.preventDefault();
  });

  measure();
  if ("ResizeObserver" in window) new ResizeObserver(measure).observe(stage);
  else window.addEventListener("resize", measure);
  indexButtons[0].setAttribute("aria-current", "true");
  stage.setAttribute("aria-activedescendant", cards[0].id);
  requestAnimationFrame(draw);
});

document.querySelectorAll('a[href]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const url = new URL(anchor.href, window.location.href);
    if (url.origin !== window.location.origin || url.hash || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    document.body.classList.add("page-leaving");
    window.setTimeout(() => { window.location.href = url.href; }, reducedMotion ? 0 : 300);
  });
});
