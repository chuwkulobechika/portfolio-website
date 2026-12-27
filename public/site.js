const root = document.documentElement;
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const still = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
root.classList.add("js");

/* Theme */
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches);
const showTheme = () => root.classList.toggle("is-dark", isDark());
const saved = localStorage.getItem("cc-theme");
if (saved === "light" || saved === "dark") root.dataset.theme = saved;
showTheme();
systemDark.addEventListener("change", showTheme);
$$("[data-theme-toggle]").forEach((button) =>
  button.addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    localStorage.setItem("cc-theme", root.dataset.theme);
    showTheme();
  }),
);
requestAnimationFrame(() => root.classList.add("is-ready"));

/* Runs a frame loop only while the element is on screen. */
function whileVisible(element, frame) {
  let id = 0;
  let last = 0;
  const loop = (now) => {
    frame(Math.min(0.05, (now - (last || now)) / 1000), now);
    last = now;
    id = requestAnimationFrame(loop);
  };
  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(id);
    last = 0;
    if (entry.isIntersecting) id = requestAnimationFrame(loop);
  }).observe(element);
}

/* Signature writing itself */
function write(svg) {
  if (!svg || still.matches) return;
  svg.classList.remove("is-writing");
  void svg.getBoundingClientRect();
  svg.classList.add("is-writing");
}
const signObserver = new IntersectionObserver((entries, observer) =>
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    write(entry.target);
    observer.unobserve(entry.target);
  }), { threshold: 0.4 });
$$("[data-written]").forEach((svg) => signObserver.observe(svg));
$$("[data-sign]").forEach((button) => button.addEventListener("click", () => write($("svg", button))));

/* Entrances */
const risers = [
  ...$$(".cases > h2, .case-copy, .shots-head, .bridge a > *, .person > h2, .person-body p, .person-skills h3, .person-skills li, .closing-copy > *, .endmark-signature, .studio-section-heading > *, .practice-intro > *, .practice-grid article"),
];
if (!still.matches) {
  const riseObserver = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry, i) => {
      entry.target.style.setProperty("--wait", `${i * 70}ms`);
      entry.target.classList.add("is-in");
      riseObserver.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  risers.forEach((element) => { element.classList.add("rise"); riseObserver.observe(element); });
}

/* Work: pieces shift with the pointer, and a label follows it */
if (finePointer.matches) {
  const list = $("[data-cursor-label]");
  if (list) {
    const label = document.createElement("div");
    label.className = "cursor-label";
    label.textContent = list.dataset.cursorLabel;
    label.setAttribute("aria-hidden", "true");
    document.body.append(label);
    list.addEventListener("pointermove", (event) => {
      label.classList.toggle("is-on", Boolean(event.target.closest(".art")));
      label.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
    });
    list.addEventListener("pointerleave", () => label.classList.remove("is-on"));
    addEventListener("scroll", () => label.classList.remove("is-on"), { passive: true });
  }
  if (!still.matches) $$("[data-art]").forEach((art) => {
    art.addEventListener("pointermove", (event) => {
      const box = art.getBoundingClientRect();
      art.style.setProperty("--mx", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
      art.style.setProperty("--my", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
    });
    art.addEventListener("pointerleave", () => { art.style.setProperty("--mx", 0); art.style.setProperty("--my", 0); });
  });
}

/* Shots: packed columns, filters, viewer */
const wall = $("[data-shot-wall]");
if (wall) {
  const items = $$(".shot", wall);
  const pack = () => {
    wall.classList.remove("is-packed");
    const columns = getComputedStyle(wall).gridTemplateColumns.split(" ").length;
    const gap = parseFloat(getComputedStyle(wall).columnGap) || 16;
    const width = (wall.clientWidth - gap * (columns - 1)) / columns;
    wall.classList.add("is-packed");
    const heights = Array(columns).fill(0);
    const shown = items.filter((item) => !item.hidden);
    shown.forEach((item) => { item.style.width = `${width}px`; });
    shown.map((item) => item.offsetHeight).forEach((height, i) => {
      const column = heights.indexOf(Math.min(...heights));
      shown[i].style.transform = `translate(${column * (width + gap)}px, ${heights[column]}px)`;
      heights[column] += height + gap;
    });
    wall.style.height = `${Math.max(...heights) - gap}px`;
  };
  pack();
  document.fonts?.ready.then(pack);
  let known = wall.clientWidth;
  new ResizeObserver(() => { if (wall.clientWidth !== known) { known = wall.clientWidth; pack(); } }).observe(wall);
  requestAnimationFrame(() => requestAnimationFrame(() => wall.classList.add("is-live")));

  const filters = $$("[data-filter]");
  filters.forEach((button) => button.addEventListener("click", () => {
    filters.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
    const filter = button.dataset.filter;
    items.forEach((item) => { item.hidden = filter === "Live" ? !("live" in item.dataset) : filter !== "All" && item.dataset.kind !== filter; });
    pack();
  }));

  const viewer = $("[data-viewer]");
  let current = null;
  const openable = () => $$(".shot:not([hidden]) [data-shot]", wall);
  const show = (button) => {
    current = button;
    const image = $("img", button);
    const card = button.closest(".shot");
    const large = $("[data-viewer-image]", viewer);
    large.src = image.src;
    large.alt = image.alt;
    large.width = image.width;
    large.height = image.height;
    large.setAttribute("width", image.getAttribute("width"));
    large.setAttribute("height", image.getAttribute("height"));
    large.style.width = "auto";
    large.style.height = "auto";
    $("[data-viewer-title]", viewer).textContent = $("h3", card).textContent;
    $("[data-viewer-note]", viewer).textContent = $("p", card).textContent;
    const site = $("[data-shot-site]", card);
    const visit = $("[data-viewer-site]", viewer);
    visit.hidden = !site;
    if (site) visit.href = site.href;
    else visit.removeAttribute("href");
  };
  const step = (by) => { const list = openable(); show(list[(list.indexOf(current) + by + list.length) % list.length]); };
  $$("[data-shot]", wall).forEach((button) => button.addEventListener("click", () => { show(button); viewer.showModal(); }));
  $("[data-viewer-prev]", viewer).addEventListener("click", () => step(-1));
  $("[data-viewer-next]", viewer).addEventListener("click", () => step(1));
  $("[data-viewer-close]", viewer).addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener("keydown", (event) => { if (event.key === "ArrowRight") step(1); if (event.key === "ArrowLeft") step(-1); });
}

/* Name card: a damped pendulum you can grab, and a press that turns it over */
const lanyard = $("[data-lanyard]");
if (lanyard) {
  const card = $("[data-namecard]", lanyard);
  let angle = still.matches ? 0 : 9;
  let speed = 0;
  let grab = null;
  let moved = 0;
  const pivot = () => { const box = lanyard.parentElement.getBoundingClientRect(); return { x: lanyard.offsetLeft + lanyard.offsetWidth / 2 + box.left - (lanyard.offsetParent === lanyard.parentElement ? 0 : box.left), y: box.top - 96 }; };
  const angleAt = (event) => { const p = pivot(); return (Math.atan2(p.x - event.clientX, event.clientY - p.y) * 180) / Math.PI; };
  card.addEventListener("pointerdown", (event) => {
    grab = { from: angleAt(event) - angle, x: event.clientX, y: event.clientY };
    moved = 0;
    card.setPointerCapture(event.pointerId);
  });
  card.addEventListener("pointermove", (event) => {
    if (!grab) return;
    moved = Math.max(moved, Math.hypot(event.clientX - grab.x, event.clientY - grab.y));
    if (still.matches) return;
    const next = Math.max(-38, Math.min(38, angleAt(event) - grab.from));
    speed = (next - angle) * 40;
    angle = next;
  });
  const release = () => { grab = null; };
  card.addEventListener("pointerup", release);
  card.addEventListener("pointercancel", release);
  card.addEventListener("click", () => {
    if (moved > 6) { moved = 0; return; }
    card.setAttribute("aria-pressed", String(card.getAttribute("aria-pressed") !== "true"));
  });
  if (!still.matches) whileVisible(lanyard, (dt, now) => {
    if (!grab) {
      speed += (-angle * 16 - speed * 0.75 + Math.sin(now / 1400) * 2.2) * dt;
      speed = Math.max(-160, Math.min(160, speed));
      angle += speed * dt;
    }
    lanyard.style.setProperty("--turn", `${angle.toFixed(2)}deg`);
  });
}

/* Copy email */
$$("[data-copy]").forEach((button) => {
  const label = $("[data-copy-label]", button);
  const original = label.textContent;
  label.setAttribute("aria-live", "polite");
  button.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(button.dataset.copy); label.textContent = "Copied"; }
    catch { label.textContent = "Select the email below"; }
    setTimeout(() => { label.textContent = original; }, 2000);
  });
});

/* Studio ring */
const lab = $("[data-lab]");
if (lab) {
  const ring = $("[data-lab-ring]", lab);
  const cards = $$("figure", ring);
  const shade = (spin) => cards.forEach((card, i) => {
    const near = (Math.cos(((360 / cards.length) * i + spin) * Math.PI / 180) + 1) / 2;
    card.style.filter = `brightness(${(0.28 + near * 0.72).toFixed(2)})`;
  });
  if (still.matches) { shade(18); ring.style.setProperty("--spin", "18deg"); }
  else {
    let drift = 0;
    let shown = 0;
    whileVisible(lab, (dt) => {
      drift += dt * 5;
      const progress = -lab.getBoundingClientRect().top / Math.max(1, lab.offsetHeight - innerHeight);
      shown += (progress * 300 - shown) * 0.12;
      ring.style.setProperty("--spin", `${(-drift - shown).toFixed(2)}deg`);
      shade(-drift - shown);
    });
  }
}

/* Dock follows the section on screen */
const spies = $$("[data-spy]");
if (spies.length) {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    const link = spies.find((item) => item.dataset.spy === entry.target.id);
    if (entry.isIntersecting) link?.setAttribute("aria-current", "true");
    else link?.removeAttribute("aria-current");
  }), { rootMargin: "-50% 0px -50% 0px" });
  spies.forEach((link) => { const target = document.getElementById(link.dataset.spy); if (target) observer.observe(target); });
}

/* Ask Lowbe: scripted answers built from the site's own copy */
const ask = $("[data-ask]");
if (ask) {
  const opener = $("[data-ask-open]");
  const log = $("[data-ask-log]", ask);
  const chips = $("[data-ask-chips]", ask);
  const data = $("[data-ask-data]", ask);
  const list = JSON.parse(data.textContent);
  const intro = log.innerHTML;
  const starters = chips.innerHTML;
  const toggle = (open) => {
    ask.hidden = !open;
    opener.setAttribute("aria-expanded", String(open));
    if (open) { if (finePointer.matches) $("input", ask).focus(); } else opener.focus();
  };
  const say = (className, text, links = []) => {
    const bubble = document.createElement("p");
    bubble.className = className;
    bubble.textContent = text;
    links.forEach(({ label, href }) => {
      const link = document.createElement("a");
      link.href = href;
      link.textContent = label;
      bubble.append(link);
    });
    log.append(bubble);
    log.scrollTop = log.scrollHeight;
  };
  const find = (question) => {
    const exact = list.find((item) => item.q === question);
    if (exact) return exact;
    const words = question.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    const common = new Set(["do", "you", "work", "time", "who", "about"]);
    let best = null;
    let top = 0;
    list.forEach((item) => {
      const score = item.keys.reduce((sum, key) => sum + (words.includes(key) ? (common.has(key) ? 1 : 3) : 0), 0);
      if (score > top) { top = score; best = item; }
    });
    return best;
  };
  const reply = (question) => {
    say("ask-mine", question);
    const answer = find(question);
    setTimeout(() => {
      if (answer) say("ask-reply", answer.a, answer.links);
      else say("ask-reply", "That is not on the site yet. Email is the best place to ask.", [{ label: data.dataset.email, href: `mailto:${data.dataset.email}` }]);
      const next = list.filter((item) => item !== answer).sort(() => Math.random() - 0.5).slice(0, 3);
      chips.replaceChildren(...next.map((item) => Object.assign(document.createElement("button"), { type: "button", textContent: item.q })));
    }, still.matches ? 0 : 320);
  };
  opener.addEventListener("click", () => toggle(ask.hidden));
  $("[data-ask-close]", ask).addEventListener("click", () => toggle(false));
  $("[data-ask-clear]", ask).addEventListener("click", () => { log.innerHTML = intro; chips.innerHTML = starters; });
  chips.addEventListener("click", (event) => { const button = event.target.closest("button"); if (button) reply(button.textContent); });
  $("[data-ask-form]", ask).addEventListener("submit", (event) => {
    event.preventDefault();
    const input = event.target.elements.q;
    const question = input.value.trim();
    if (!question) return;
    input.value = "";
    reply(question);
  });
  addEventListener("keydown", (event) => { if (event.key === "Escape" && !ask.hidden) toggle(false); });
}

/* Case study recordings: play in view, stay still when motion is reduced */
$$("[data-clip]").forEach((clip) => {
  let stopped = still.matches;
  let ours = false;
  clip.addEventListener("pause", () => { if (!ours && !clip.ended) stopped = true; ours = false; });
  clip.addEventListener("play", () => { stopped = false; });
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !stopped) clip.play().catch(() => {});
    else if (!entry.isIntersecting && !clip.paused) { ours = true; clip.pause(); }
  }, { threshold: 0.4 }).observe(clip);
});
