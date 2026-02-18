const burger = document.querySelector(".burger");
const navLinks = document.querySelector(".nav-links");

if (burger && navLinks) {
  burger.addEventListener("click", () => {
    const expanded = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!expanded));
    burger.classList.toggle("active");
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a[href^='#']").forEach((a) => {
    a.addEventListener("click", () => {
      burger.classList.remove("active");
      navLinks.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });
}

const reduceMotion =
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function createStar() {
  const s = document.createElement("div");
  s.className = "star";
  s.innerHTML = "·";
  s.style.left = Math.random() * 100 + "vw";
  s.style.top = "-20px";
  s.style.fontSize = Math.random() * 25 + 10 + "px";
  const d = Math.random() * 5 + 5;
  s.style.transition = `transform ${d}s linear, opacity ${d}s linear`;
  document.body.appendChild(s);
  setTimeout(() => {
    s.style.transform = "translateY(110vh)";
    s.style.opacity = "0";
  }, 50);
  setTimeout(() => {
    s.remove();
  }, d * 1000);
}

if (!reduceMotion) {
  setInterval(createStar, 600);
}

function splitLetters(el) {
  const text = el.textContent.trim();
  el.textContent = "";
  const wrap = document.createElement("span");
  wrap.className = "letters";
  for (const ch of text) {
    const span = document.createElement("span");
    span.className = "letter";
    span.textContent = ch;
    wrap.appendChild(span);
  }
  el.appendChild(wrap);
  requestAnimationFrame(() => {
    [...el.querySelectorAll(".letter")].forEach((l, i) => {
      setTimeout(() => l.classList.add("in"), i * 35);
    });
  });
}

const heroTitle = document.querySelector(".hero-content h1");
if (heroTitle) {
  splitLetters(heroTitle);
}

const heroP = document.querySelector(".hero-content p");
const phrases = [
  "Graphisme haut de gamme",
  "Bots Discord sur mesure",
  "Branding & identité visuelle",
];
if (heroP) {
  let idx = 0;
  const D = 650;
  function setText(t) {
    heroP.textContent = t;
  }
  setText(phrases[idx]);
  heroP.classList.add("swap-in");
  function cycle() {
    if (reduceMotion) {
      idx = (idx + 1) % phrases.length;
      setText(phrases[idx]);
      setTimeout(cycle, 4000);
      return;
    }
    heroP.classList.remove("swap-in");
    heroP.classList.add("swap-out");
    setTimeout(() => {
      idx = (idx + 1) % phrases.length;
      setText(phrases[idx]);
      heroP.classList.remove("swap-out");
      heroP.classList.add("swap-in");
      setTimeout(cycle, 3500);
    }, D);
  }
  setTimeout(cycle, 3500);
}

function countUp(el, targetText) {
  const digits = (targetText.match(/\d+/) || ["0"])[0];
  const total = parseInt(digits, 10);
  const prefix = targetText.replace(/\d+.*/, "");
  const suffix = targetText.slice(prefix.length + digits.length);
  let current = 0;
  const dur = 1200;
  const start = performance.now();
  function step(t) {
    const p = Math.min((t - start) / dur, 1);
    current = Math.floor((total * (1 - Math.cos(p * Math.PI))) / 2 * 2);
    el.textContent = prefix + current + suffix;
    if (p < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = prefix + total + suffix;
    }
  }
  requestAnimationFrame(step);
}

const statValues = [...document.querySelectorAll(".stat-value")];
if (statValues.length) {
  const hero = document.querySelector(".hero-banner");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          statValues.forEach((v) => countUp(v, v.textContent));
          io.disconnect();
        }
      });
    },
    { threshold: 0.4 }
  );
  if (hero) io.observe(hero);
}

let rafId = null;
const heroContent = document.querySelector(".hero-content");
if (heroContent && !reduceMotion) {
  const strength = 10;
  function onMove(e) {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      heroContent.style.transform = `translate3d(${x * strength}px,${y * strength}px,0)`;
    });
  }
  window.addEventListener("mousemove", onMove);
}

const cursorGlow = document.querySelector(".cursor-glow");
if (cursorGlow && !reduceMotion) {
  let rafCursor = 0;
  let mx = 0, my = 0;
  function moveCursor(ev) {
    mx = ev.clientX;
    my = ev.clientY;
    cancelAnimationFrame(rafCursor);
    rafCursor = requestAnimationFrame(() => {
      cursorGlow.style.left = `${mx}px`;
      cursorGlow.style.top = `${my}px`;
      const gx = (mx / window.innerWidth) * 100;
      const gy = (my / window.innerHeight) * 100 - 20;
      document.body.style.setProperty("--gx", `${gx}%`);
      document.body.style.setProperty("--gy", `${gy}%`);
    });
  }
  window.addEventListener("mousemove", moveCursor);
  window.addEventListener("pointermove", moveCursor);
  window.addEventListener("mouseleave", () => cursorGlow.classList.add("hidden"));
  window.addEventListener("mouseenter", () => cursorGlow.classList.remove("hidden"));
  window.addEventListener("touchstart", () => cursorGlow.classList.add("hidden"), { passive: true });
  window.addEventListener("mousedown", ()=> cursorGlow.classList.add("clicking"));
  window.addEventListener("mouseup", ()=> cursorGlow.classList.remove("clicking"));
}

const progressBar = document.querySelector(".scroll-progress");
if (progressBar) {
  let rafProg = 0;
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const p = docH > 0 ? (scrollTop / docH) * 100 : 0;
    progressBar.style.width = `${p}%`;
  }
  function onScroll() {
    cancelAnimationFrame(rafProg);
    rafProg = requestAnimationFrame(updateProgress);
  }
  updateProgress();
  window.addEventListener("scroll", onScroll);
  window.addEventListener("resize", onScroll);
}
document.querySelectorAll(".work-card").forEach((card) => {
  let rId;
  if (reduceMotion) return;
  card.addEventListener("mousemove", (e) => {
    const b = card.getBoundingClientRect();
    const x = e.clientX - b.left;
    const y = e.clientY - b.top;
    const nx = x / b.width - 0.5;
    const ny = y / b.height - 0.5;
    cancelAnimationFrame(rId);
    rId = requestAnimationFrame(() => {
      card.style.transform = `perspective(700px) rotateY(${nx * 6}deg) rotateX(${
        -ny * 6
      }deg) translateY(-10px)`;
    });
  });
  card.addEventListener("mouseleave", () => {
    cancelAnimationFrame(rId);
    card.style.transform = "";
  });
});

// Click ripple + delayed modal open from data-attributes
document.querySelectorAll(".work-card").forEach((card) => {
  const ds = card.dataset;
  if (!ds || !ds.title || (!ds.images && !ds.folder)) return;
  card.addEventListener("click", async (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rip = document.createElement("span");
    rip.className = "ripple";
    rip.style.left = `${x}px`;
    rip.style.top = `${y}px`;
    card.appendChild(rip);
    rip.addEventListener("animationend", () => rip.remove(), { once: true });
    let imgs = [];
    if (ds.images) {
      imgs = (() => {
        const raw = ds.images.trim();
        if (!raw) return [];
        try {
          const arr = JSON.parse(raw);
          if (Array.isArray(arr)) return arr;
        } catch {}
        return raw.split(",").map((s) => s.trim()).filter(Boolean);
      })();
    } else if (ds.folder) {
      const folder = ds.folder;
      const prefix = ds.prefix || "img";
      const ext = ds.ext || ".png";
      const max = parseInt(ds.max || "30", 10) || 30;
      const start = parseInt(ds.start || "1", 10) || 1;
      let hits = 0;
      let misses = 0;
      for (let i = start; i <= max; i++) {
        const url = `${folder}/${prefix}${i}${ext}`;
        /* eslint-disable no-await-in-loop */
        const ok = await new Promise((res) => {
          const im = new Image();
          im.onload = () => res(true);
          im.onerror = () => res(false);
          im.src = url;
        });
        if (ok) {
          imgs.push(url);
          hits++;
          misses = 0;
        } else if (hits > 0) {
          misses++;
          if (misses >= 3) break;
        }
      }
    }
    if (!imgs.length) {
      const cover = card.querySelector("img") && card.querySelector("img").getAttribute("src");
      if (cover) imgs = [cover];
    }
    setTimeout(() => openModal(ds.title, imgs, ds.desc || "", ds.price || ""), reduceMotion ? 0 : 140);
  });
});

let modalState = { images: [], index: 0 };

window.openModal = function (title, images, desc, price) {
  modalState.images = images;
  modalState.index = 0;
  const c = document.getElementById("modalImagesContainer");
  Array.from(c.querySelectorAll("img")).forEach((el) => el.remove());
  const dotsWrap = document.getElementById("modalDots");
  if (dotsWrap) dotsWrap.innerHTML = "";
  images.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src;
    img.loading = "lazy";
    if (i === 0) img.classList.add("active");
    c.appendChild(img);
  });
  if (dotsWrap && images.length > 1) {
    images.forEach((_, i) => {
      const b = document.createElement("button");
      b.setAttribute("aria-label", "Aller à l'image " + (i + 1));
      if (i === 0) b.classList.add("active");
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        modalState.index = i;
        showModalIndex(modalState.index);
      });
      dotsWrap.appendChild(b);
    });
  }
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalDesc").innerText = desc;
  const p = document.getElementById("modalPrice");
  if (price) {
    p.innerText = price;
    p.style.display = "block";
  } else {
    p.style.display = "none";
  }
  document.getElementById("projectModal").classList.add("active");
  document.body.style.overflow = "hidden";
  document.getElementById("projectModal").scrollTop = 0;
  const first = c.querySelector("img");
  if (first) first.focus();
  const prevBtn = document.querySelector(".modal-prev");
  const nextBtn = document.querySelector(".modal-next");
  const showNav = images.length > 1;
  if (prevBtn) prevBtn.style.display = showNav ? "" : "none";
  if (nextBtn) nextBtn.style.display = showNav ? "" : "none";
  let startX = 0;
  let dragging = false;
  c.addEventListener("pointerdown", (e) => {
    dragging = true;
    startX = e.clientX;
  }, { once: true });
  c.addEventListener("pointerup", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 40) {
      if (dx < 0) nextImg();
      else prevImg();
    }
    dragging = false;
  }, { once: true });
};

function showModalIndex(i) {
  const imgs = [...document.querySelectorAll("#modalImagesContainer img")];
  const current = imgs.findIndex((im) => im.classList.contains("active"));
  if (current === i || !imgs[i]) {
    return;
  }
  if (reduceMotion) {
    imgs.forEach((im) => {
      im.classList.remove("active", "entering", "leaving");
      im.style.display = "none";
    });
    imgs[i].style.display = "block";
    imgs[i].classList.add("active");
  } else {
    if (current >= 0) {
      const out = imgs[current];
      out.classList.remove("active", "entering");
      out.classList.add("leaving");
      out.addEventListener(
        "animationend",
        () => {
          out.classList.remove("leaving");
          out.style.display = "none";
        },
        { once: true }
      );
    }
    const incoming = imgs[i];
    incoming.style.display = "block";
    incoming.classList.add("entering");
    incoming.addEventListener(
      "animationend",
      () => {
        incoming.classList.remove("entering");
        incoming.classList.add("active");
      },
      { once: true }
    );
  }
  const dots = document.querySelectorAll("#modalDots button");
  if (dots.length) {
    dots.forEach((d) => d.classList.remove("active"));
    if (dots[i]) dots[i].classList.add("active");
  }
}

function nextImg() {
  if (!modalState.images.length) return;
  modalState.index = (modalState.index + 1) % modalState.images.length;
  showModalIndex(modalState.index);
}

function prevImg() {
  if (!modalState.images.length) return;
  modalState.index =
    (modalState.index - 1 + modalState.images.length) % modalState.images.length;
  showModalIndex(modalState.index);
}

const prevBtn = document.querySelector(".modal-prev");
const nextBtn = document.querySelector(".modal-next");

if (prevBtn) {
  prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    prevImg();
  });
}
if (nextBtn) {
  nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    nextImg();
  });
}

window.addEventListener("keydown", (e) => {
  const m = document.getElementById("projectModal");
  if (!m.classList.contains("active")) return;
  if (e.key === "Escape") {
    window.closeModal();
  } else if (e.key === "ArrowRight") {
    nextImg();
  } else if (e.key === "ArrowLeft") {
    prevImg();
  }
});

window.closeModal = function () {
  document.getElementById("projectModal").classList.remove("active");
  document.body.style.overflow = "auto";
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((x) => {
      if (x.isIntersecting) {
        if (!x.target.classList.contains("active")) {
          const delay = x.target.dataset.delay || Math.random() * 120;
          x.target.style.transitionDelay = `${delay}ms`;
        }
        x.target.classList.add("active");
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

document.querySelectorAll("a[href^='#']").forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href").slice(1);
    const t = document.getElementById(id);
    if (t) {
      e.preventDefault();
      window.scrollTo({ top: t.offsetTop - 70, behavior: "smooth" });
    }
  });
});

const st = document.querySelector(".scroll-top");
if (st) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      st.classList.add("show");
    } else {
      st.classList.remove("show");
    }
  });
  st.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
