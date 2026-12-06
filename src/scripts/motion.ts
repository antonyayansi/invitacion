import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function splitChars(el: HTMLElement) {
  const text = el.textContent?.trim() ?? "";
  if (!text || el.dataset.split === "1") return el.querySelectorAll<HTMLElement>(".char");

  el.dataset.split = "1";
  el.setAttribute("aria-label", text);
  el.textContent = "";

  const words = text.split(/\s+/);
  words.forEach((word, wi) => {
    const wordEl = document.createElement("span");
    wordEl.className = "word";
    wordEl.style.display = "inline-block";
    wordEl.style.whiteSpace = "nowrap";

    [...word].forEach((ch) => {
      const charEl = document.createElement("span");
      charEl.className = "char";
      charEl.style.display = "inline-block";
      charEl.textContent = ch;
      wordEl.appendChild(charEl);
    });

    el.appendChild(wordEl);
    if (wi < words.length - 1) {
      el.appendChild(document.createTextNode(" "));
    }
  });

  return el.querySelectorAll<HTMLElement>(".char");
}

function floatTogas() {
  document.querySelectorAll<HTMLElement>(".toga__svg").forEach((el, i) => {
    gsap.to(el, {
      y: -8,
      rotation: 2.5,
      duration: 2.6 + i * 0.2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
  });
}

function gateIntro() {
  const inner = document.querySelector<HTMLElement>(".gate__inner");
  if (!inner) return;

  const pieces = [
    ...inner.querySelectorAll<HTMLElement>(
      ".gate__for:not([hidden]), .gate__badge, .gate__toga, .gate__name, .gate__tag, .gate__btn",
    ),
  ];

  gsap.set(pieces, { opacity: 0, y: 28, filter: "blur(8px)" });

  const name = inner.querySelector<HTMLElement>(".gate__name");
  const chars = name ? splitChars(name) : [];

  if (name) gsap.set(name, { perspective: 700 });
  if (chars.length) gsap.set(chars, { opacity: 0, y: 36, rotateX: -50 });

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.to(pieces.filter((p) => !p.classList.contains("gate__name")), {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    duration: 0.85,
    stagger: 0.1,
  });

  if (name) {
    tl.to(
      name,
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.2 },
      "-=0.55",
    );
  }

  if (chars.length) {
    tl.to(
      chars,
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.7,
        stagger: 0.035,
        ease: "back.out(1.6)",
      },
      "-=0.45",
    );
  }

  const toga = inner.querySelector(".gate__toga .toga__svg");
  if (toga) {
    tl.fromTo(
      toga,
      { scale: 0.6, rotate: -18 },
      { scale: 1, rotate: 0, duration: 0.9, ease: "elastic.out(1, 0.55)" },
      "-=0.85",
    );
  }
}

function heroIntro() {
  const frame = document.querySelector(".hero__frame");
  if (!frame) return;

  const items = frame.querySelectorAll<HTMLElement>(
    ".hero__for:not([hidden]), .hero__toga, .hero__kicker, .hero__name, .hero__career, .hero__actions",
  );
  const name = frame.querySelector<HTMLElement>(".hero__name");
  const chars = name ? splitChars(name) : [];
  const scroll = document.querySelector(".hero__scroll");

  gsap.set(items, { opacity: 0, y: 40, filter: "blur(10px)" });
  if (chars.length) gsap.set(chars, { opacity: 0, y: 50, scale: 0.85 });
  if (scroll) gsap.set(scroll, { opacity: 0, y: 12 });

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.to(items, {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    duration: 0.9,
    stagger: 0.09,
  });

  if (chars.length) {
    tl.to(
      chars,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.75,
        stagger: 0.028,
        ease: "back.out(1.7)",
      },
      "-=0.7",
    );
  }

  const toga = frame.querySelector(".hero__toga .toga__svg");
  if (toga) {
    tl.fromTo(
      toga,
      { scale: 0.4, rotate: -25, y: 30 },
      { scale: 1, rotate: 0, y: 0, duration: 1.05, ease: "elastic.out(1, 0.5)" },
      "-=1.05",
    );
  }

  if (scroll) {
    tl.to(scroll, { opacity: 1, y: 0, duration: 0.55 }, "-=0.35");
  }

  return tl;
}

function openGate() {
  const gate = document.querySelector<HTMLElement>("[data-gate]");
  const openBtn = document.querySelector<HTMLButtonElement>("[data-open-invite]");
  if (!gate || !openBtn) return;

  openBtn.addEventListener(
    "click",
    () => {
      document.body.classList.remove("is-locked");

      const tl = gsap.timeline({
        defaults: { ease: "power4.inOut" },
        onComplete: () => {
          gate.remove();
          window.dispatchEvent(new CustomEvent("invite:opened"));
        },
      });

      tl.to(gate.querySelector(".gate__inner"), {
        scale: 1.12,
        opacity: 0,
        filter: "blur(16px)",
        y: -30,
        duration: 0.7,
      })
        .to(
          gate,
          {
            opacity: 0,
            duration: 0.55,
          },
          "-=0.35",
        )
        .add(() => {
          heroIntro();
        }, "-=0.25");
    },
    { once: true },
  );
}

function scrollScenes() {
  const reveals = gsap.utils.toArray<HTMLElement>(
    ".details .reveal:not(.meta__row), .location .reveal, .footer .reveal",
  );

  reveals.forEach((el) => {
    if (el.hasAttribute("hidden")) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 48, filter: "blur(8px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      },
    );
  });

  const metaRows = gsap.utils.toArray<HTMLElement>(".meta__row");
  if (metaRows.length) {
    gsap.fromTo(
      metaRows,
      { opacity: 0, x: -24 },
      {
        opacity: 1,
        x: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".meta",
          start: "top 85%",
        },
      },
    );
  }

  const ticks = gsap.utils.toArray<HTMLElement>(".countdown__tick");
  if (ticks.length) {
    gsap.fromTo(
      ticks,
      { opacity: 0, y: 24, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.65,
        stagger: 0.08,
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: ".countdown",
          start: "top 88%",
        },
      },
    );
  }

  const map = document.querySelector(".location__map");
  if (map) {
    gsap.fromTo(
      map,
      { opacity: 0, y: 40, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: map,
          start: "top 90%",
        },
      },
    );
  }
}

function enhanceButtons() {
  const buttons = document.querySelectorAll<HTMLElement>(
    ".btn, .gate__btn, .confirm, .location__cta, .music-btn",
  );

  buttons.forEach((btn) => {
    if (btn.dataset.funHover === "1") return;
    btn.dataset.funHover = "1";

    const icon = btn.querySelector<HTMLElement>("svg, .icon");
    let hovering = false;

    gsap.set(btn, { transformOrigin: "50% 50%" });
    if (icon) gsap.set(icon, { transformOrigin: "50% 50%" });

    const enter = () => {
      hovering = true;
      gsap.to(btn, {
        scale: 1.07,
        y: -4,
        duration: 0.45,
        ease: "elastic.out(1, 0.45)",
      });
      gsap.fromTo(
        btn,
        { rotate: -1.5 },
        { rotate: 0, duration: 0.55, ease: "elastic.out(1, 0.4)" },
      );

      if (icon) {
        gsap.fromTo(
          icon,
          { rotate: -18, scale: 0.85, y: 2 },
          {
            rotate: 0,
            scale: 1.15,
            y: 0,
            duration: 0.55,
            ease: "back.out(2.2)",
          },
        );
      }
    };

    const leave = () => {
      hovering = false;
      gsap.to(btn, {
        scale: 1,
        x: 0,
        y: 0,
        rotate: 0,
        duration: 0.4,
        ease: "power3.out",
      });
      if (icon) {
        gsap.to(icon, {
          rotate: 0,
          scale: 1,
          y: 0,
          duration: 0.35,
          ease: "power2.out",
        });
      }
    };

    const move = (e: PointerEvent) => {
      if (!hovering) return;
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
      const dy = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
      gsap.to(btn, {
        x: dx * 10,
        y: dy * 8 - 4,
        rotate: dx * 4,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
      if (icon) {
        gsap.to(icon, {
          x: dx * 4,
          y: dy * 3,
          rotate: dx * 12,
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    const press = () => {
      gsap.to(btn, {
        scale: 0.94,
        duration: 0.12,
        ease: "power2.in",
      });
    };

    const release = () => {
      gsap.to(btn, {
        scale: hovering ? 1.07 : 1,
        duration: 0.45,
        ease: "elastic.out(1, 0.45)",
      });
      if (icon) {
        gsap.fromTo(
          icon,
          { rotate: 16, scale: 0.9 },
          { rotate: 0, scale: hovering ? 1.12 : 1, duration: 0.5, ease: "back.out(2)" },
        );
      }
    };

    btn.addEventListener("pointerenter", enter);
    btn.addEventListener("pointerleave", leave);
    btn.addEventListener("pointermove", move);
    btn.addEventListener("pointerdown", press);
    btn.addEventListener("pointerup", release);
  });
}

export function initMotion() {
  document.documentElement.classList.add("has-gsap");

  if (reduce) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    document.body.classList.remove("is-locked");
    return;
  }

  // Keep reveals invisible until GSAP owns them
  gsap.set(".page .reveal, .footer .reveal", { opacity: 0 });

  gateIntro();
  floatTogas();
  openGate();
  enhanceButtons();

  // Scroll scenes ready once invitation is open (content was hidden)
  const armScroll = () => {
    requestAnimationFrame(() => {
      scrollScenes();
      enhanceButtons(); // music / confirm may appear after open
      ScrollTrigger.refresh();
    });
  };

  const gate = document.querySelector("[data-gate]");
  if (gate) {
    window.addEventListener("invite:opened", armScroll, { once: true });
  } else {
    armScroll();
  }
}
