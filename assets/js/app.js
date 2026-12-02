/* Abian Linux — site interactions */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  /* ------------------------------------------------------------------ toast */
  const toast = document.getElementById("toast");
  let toastTimer = 0;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  /* -------------------------------------------------------- scroll progress */
  const progress = document.getElementById("scroll-progress");
  const header = document.getElementById("site-header");

  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    if (progress) progress.style.width = `${Math.min(100, ratio * 100)}%`;
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------- mobile nav */
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  function closeMenu() {
    if (!menuToggle || !navLinks) return;
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      navLinks.classList.toggle("is-open", !open);
      document.body.classList.toggle("no-scroll", !open);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) closeMenu();
    });
  }

  /* ------------------------------------------------------ active nav links */
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navAnchors
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navAnchors.forEach((link) => {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        });
      },
      { rootMargin: "-40% 0px -52% 0px", threshold: 0 }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  /* ---------------------------------------------------------- reveal on view */
  const revealItems = document.querySelectorAll(".reveal");

  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------ tilt */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".tilt").forEach((card) => {
      let frame = 0;

      card.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;

        card.style.setProperty("--mx", `${(px * 100).toFixed(2)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(2)}%`);

        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const rx = (0.5 - py) * 5;
          const ry = (px - 0.5) * 7;
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(
            2
          )}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
        });
      });

      card.addEventListener("pointerleave", () => {
        if (frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
        card.style.transform = "";
        card.style.removeProperty("--mx");
        card.style.removeProperty("--my");
      });
    });
  }

  /* ---------------------------------------------------------- cursor glow */
  const glow = document.getElementById("cursor-glow");

  if (glow && finePointer && !reduceMotion) {
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let running = false;

    const animateGlow = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.5 || Math.abs(targetY - currentY) > 0.5) {
        requestAnimationFrame(animateGlow);
      } else {
        running = false;
      }
    };

    window.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType === "touch") return;
        targetX = event.clientX;
        targetY = event.clientY;
        if (!running) {
          running = true;
          requestAnimationFrame(animateGlow);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------ particle field */
  const canvas = document.getElementById("particles");

  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let raf = 0;
    let visible = true;

    const mouse = { x: -9999, y: -9999 };

    function makeParticles() {
      const count = Math.min(84, Math.max(28, Math.round((width * height) / 24000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.6 + 0.6,
        hue: Math.random() > 0.55 ? 188 : 262,
        alpha: Math.random() * 0.5 + 0.25,
      }));
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeParticles();
    }

    function draw() {
      if (!visible) {
        raf = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130 && dist > 0.01) {
          const push = (130 - dist) / 130;
          p.x += (dx / dist) * push * 0.6;
          p.y += (dy / dist) * push * 0.6;
        }

        ctx.beginPath();
        ctx.fillStyle = `hsla(${p.hue}, 90%, 72%, ${p.alpha})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 120) continue;

          const alpha = (1 - dist / 120) * 0.13;
          ctx.strokeStyle = `hsla(200, 90%, 75%, ${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      raf = requestAnimationFrame(draw);
    }

    window.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType === "touch") return;
        const rect = canvas.getBoundingClientRect();
        mouse.x = event.clientX - rect.left;
        mouse.y = event.clientY - rect.top;
      },
      { passive: true }
    );

    window.addEventListener("pointerleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      visible = !document.hidden;
      if (visible && !raf) raf = requestAnimationFrame(draw);
    });

    resize();
    raf = requestAnimationFrame(draw);
  }

  /* -------------------------------------------------------- hero terminal */
  const terminal = document.querySelector("#hero-terminal code");

  if (terminal) {
    const lines = [
      { text: "$ pacstrap /mnt base linux linux-firmware", cls: "t-cmd" },
      { text: ":: checking keyring...", cls: "t-dim" },
      { text: ":: verifying package signatures...", cls: "t-dim" },
      { text: ":: installing plasma-desktop...", cls: "t-ok" },
      { text: ":: detecting GPU: NVIDIA", cls: "t-dim" },
      { text: ":: installing nvidia-open + 32-bit libs", cls: "t-ok" },
      { text: ":: writing boot loader...", cls: "t-dim" },
      { text: ":: installation complete", cls: "t-ok" },
    ];

    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    async function typeLine(line, element) {
      for (let i = 1; i <= line.text.length; i++) {
        element.textContent = line.text.slice(0, i);
        await sleep(12 + Math.random() * 22);
      }
    }

    async function runTerminal() {
      if (reduceMotion) {
        terminal.textContent = lines.map((line) => line.text).join("\n");
        return;
      }

      while (true) {
        terminal.textContent = "";
        const visibleLines = [];

        for (const line of lines) {
          const row = document.createElement("span");
          row.className = "t-line";

          const text = document.createElement("span");
          text.className = line.cls;
          row.appendChild(text);
          terminal.appendChild(row);

          visibleLines.push(row);
          if (visibleLines.length > 5) {
            visibleLines.shift().remove();
          }

          await typeLine(line, text);
          await sleep(320);
        }

        await sleep(2600);
      }
    }

    runTerminal();
  }

  /* ------------------------------------------------------------------ tabs */
  document.querySelectorAll("[data-tabs]").forEach((group) => {
    const tabs = Array.from(group.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    function activate(tab) {
      tabs.forEach((item) => {
        const selected = item === tab;
        item.setAttribute("aria-selected", String(selected));
        item.tabIndex = selected ? 0 : -1;

        const panel = document.getElementById(item.getAttribute("aria-controls"));
        if (panel) panel.hidden = !selected;
      });
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (event) => {
        let next = null;

        if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
        if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === "Home") next = tabs[0];
        if (event.key === "End") next = tabs[tabs.length - 1];

        if (next) {
          event.preventDefault();
          activate(next);
          next.focus();
        }
      });
    });
  });

  /* ---------------------------------------------------------- copy buttons */
  function fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();

    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }

  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    button.addEventListener("click", async () => {
      const target = document.querySelector(button.getAttribute("data-copy-target"));
      if (!target) return;

      const text = target.textContent.trim();
      let ok = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          ok = true;
        } catch {
          ok = false;
        }
      }

      if (!ok) ok = fallbackCopy(text);

      const label = button.querySelector("span");
      const original = label ? label.textContent : "";

      if (ok) {
        if (label) label.textContent = "Copied";
        showToast("Copied to clipboard");
        setTimeout(() => {
          if (label) label.textContent = original || "Copy";
        }, 1600);
      } else {
        // Clipboard access needs a focused, secure page. Select the text so a
        // manual Ctrl+C still works instead of leaving the user stuck.
        const range = document.createRange();
        range.selectNodeContents(target);
        const selection = window.getSelection();
        if (selection) {
          selection.removeAllRanges();
          selection.addRange(range);
        }
        showToast("Selected — press Ctrl+C to copy");
      }
    });
  });

  /* ------------------------------------------------- close sibling details */
  document.querySelectorAll(".faq-list, .troubleshoot").forEach((group) => {
    group.querySelectorAll("details").forEach((detail) => {
      detail.addEventListener("toggle", () => {
        if (!detail.open) return;
        group.querySelectorAll("details").forEach((other) => {
          if (other !== detail) other.open = false;
        });
      });
    });
  });

  /* ------------------------------------------------------------------ year */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
