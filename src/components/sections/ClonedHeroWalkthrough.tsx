/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect } from "react";

const FRAMES = 240;
const frameSrc = (i: number) => `/frames/f${String(i + 1).padStart(3, "0")}.webp`;

const CH = [
  { a: 0.05, kick: "ELEVATION", t: "A façade that welcomes", d: "Stone cladding, warm timber and glass, finished with landscape lighting." },
  { a: 0.1, kick: "ENTRANCE", t: "The grand entrance", d: "A tall pivot door and a lit stone porch: first impressions, built to last." },
  { a: 0.19, kick: "LIVING", t: "Living, made luminous", d: "Marble floors, a feature fireplace and cove-lit ceilings in an open plan." },
  { a: 0.37, kick: "KITCHEN", t: "Kitchen & dining", d: "A modular kitchen with an island, open to a family dining space." },
  { a: 0.48, kick: "STAIRCASE", t: "A staircase that glows", d: "Floating treads with LED risers and a frameless glass balustrade." },
  { a: 0.57, kick: "BEDROOM", t: "The master suite", d: "Garden views, a quiet palette and an en-suite flowing in from the room." },
  { a: 0.66, kick: "BATH", t: "Spa-style bathroom", d: "Book-matched marble, a freestanding tub and a walk-in glass shower." },
];

const FIN_AT = 0.88;
const CH_END = 0.79;

const TAGS: [string, number, number, number, number][] = [
  ["STONE CLADDING", 0.23, 0.38, 0.045, 0.085],
  ["LANDSCAPE LIGHTING", 0.4, 0.8, 0.05, 0.085],
  ["PIVOT MAIN DOOR", 0.62, 0.42, 0.135, 0.175],
  ["FEATURE FIREPLACE", 0.48, 0.52, 0.215, 0.265],
  ["ITALIAN MARBLE", 0.66, 0.86, 0.225, 0.275],
  ["COVE-LIT CEILING", 0.3, 0.14, 0.3, 0.345],
  ["MODULAR KITCHEN", 0.32, 0.48, 0.395, 0.43],
  ["LED STAIRCASE", 0.76, 0.72, 0.495, 0.53],
  ["MASTER BEDROOM", 0.3, 0.6, 0.585, 0.62],
  ["FREESTANDING TUB", 0.22, 0.62, 0.685, 0.725],
  ["GLASS SHOWER", 0.62, 0.48, 0.695, 0.725],
];

const HERO_LINKS = [
  { label: "About", href: "#about" },
  { label: "Rooms & Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

export function ClonedHeroWalkthrough() {
  useEffect(() => {
    const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const qs = <T extends Element = HTMLElement>(s: string, p: ParentNode = document) =>
      p.querySelector<T>(s);
    const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
    const ease = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    document.body.classList.add("loading");

    // Build dynamic tags & rail
    const tagsEl = qs("#tags");
    const tagEls: HTMLElement[] = [];
    if (tagsEl) {
      tagsEl.innerHTML = "";
      TAGS.forEach((t) => {
        const d = document.createElement("div");
        d.className = "tag";
        d.innerHTML = `<span>${t[0]}</span><i></i><b></b>`;
        tagsEl.append(d);
        tagEls.push(d);
      });
    }

    const rail = qs("#rail");
    const ride = qs<HTMLElement>("#ride");
    const stage = qs<HTMLElement>("#stage");
    let H = stage ? stage.clientHeight : window.innerHeight;
    const railLinks: HTMLAnchorElement[] = [];
    if (rail) {
      rail.innerHTML = "";
      CH.forEach((c) => {
        const a = document.createElement("a");
        a.href = "#ride";
        a.innerHTML = `<span>${c.kick}</span><b></b>`;
        a.onclick = (e) => {
          e.preventDefault();
          if (!ride) return;
          const y = ride.offsetTop + c.a * (ride.offsetHeight - H);
          window.scrollTo({ top: y, behavior: "smooth" });
        };
        rail.append(a);
        railLinks.push(a);
      });
    }

    // Progressive 240-frame loading
    const imgs: (HTMLImageElement | null)[] = new Array(FRAMES).fill(null);
    const ok = new Uint8Array(FRAMES);
    let loadedN = 0;

    function loadFrame(i: number) {
      return new Promise<void>((resolve) => {
        if (imgs[i]) {
          resolve();
          return;
        }
        const im = new Image();
        im.decoding = "async";
        im.src = frameSrc(i);
        imgs[i] = im;
        const done = () => {
          ok[i] = 1;
          loadedN++;
          resolve();
        };
        im.onload = () => {
          (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(done);
        };
        im.onerror = () => {
          loadedN++;
          resolve();
        };
      });
    }

    const order: number[] = [];
    const seen = new Set<number>();
    for (const step of [16, 8, 4, 2, 1]) {
      for (let i = 0; i < FRAMES; i += step) {
        if (!seen.has(i)) {
          seen.add(i);
          order.push(i);
        }
      }
    }
    if (!seen.has(FRAMES - 1)) order.push(FRAMES - 1);

    async function pool(list: number[], n: number) {
      let k = 0;
      await Promise.all(
        Array.from({ length: n }, async () => {
          while (k < list.length) {
            await loadFrame(list[k++]);
          }
        })
      );
    }

    const FIRST = order.slice(0, 31);
    const bar = qs<HTMLElement>("#ldBar");
    const pc = qs<HTMLElement>("#ldPc");
    let shownPct = 0;
    const ldTick = window.setInterval(() => {
      const t = Math.min(1, loadedN / FIRST.length);
      shownPct += (t - shownPct) * 0.25;
      if (bar) bar.style.transform = `scaleX(${shownPct})`;
      if (pc) pc.textContent = Math.round(shownPct * 100) + "%";
    }, 60);

    let revealed = false;
    function reveal() {
      if (revealed) return;
      revealed = true;
      window.clearInterval(ldTick);
      if (bar) bar.style.transform = "scaleX(1)";
      if (pc) pc.textContent = "100%";
      window.setTimeout(() => {
        document.body.classList.add("loaded");
        document.body.classList.remove("loading");
        window.setTimeout(() => document.body.classList.add("ready"), 300);
        window.setTimeout(() => {
          const ld = qs<HTMLElement>("#loader");
          if (ld) ld.style.display = "none";
        }, 1200);
      }, 300);
    }

    pool(FIRST, 6).then(() => {
      reveal();
      pool(order.slice(31), 6);
    });
    const failsafeTimer = window.setTimeout(reveal, 5500);

    // Canvas setup (Retina / Full HD high-quality rendering)
    const cv = qs<HTMLCanvasElement>("#cv");
    const ctx = cv ? cv.getContext("2d", { alpha: false }) : null;
    const poster = qs<HTMLImageElement>("#poster");
    let W = 0;
    let DPR = 1;
    let lastDrawn = "";
    let frameLen = 0;

    function size() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = stage ? stage.clientHeight : window.innerHeight;
      if (cv) {
        cv.width = Math.round(W * DPR);
        cv.height = Math.round(H * DPR);
      }
      lastDrawn = "";
      const r = qs<SVGRectElement>("#frameRect");
      const fEl = qs<SVGSVGElement>("#frame");
      if (r && fEl) {
        const fs = fEl.getBoundingClientRect();
        r.setAttribute("width", String(Math.max(0, fs.width - 2)));
        r.setAttribute("height", String(Math.max(0, fs.height - 2)));
        frameLen = 2 * (fs.width + fs.height);
        r.style.strokeDasharray = String(frameLen);
      }
    }

    function cover() {
      const ar = 1920 / 1080;
      let iw: number;
      let ih: number;
      if (W / H > ar) {
        iw = W;
        ih = W / ar;
      } else {
        ih = H;
        iw = H * ar;
      }
      return { iw, ih, x: (W - iw) / 2, y: (H - ih) / 2 };
    }

    function nearest(i: number) {
      if (ok[i]) return i;
      for (let d = 1; d < FRAMES; d++) {
        if (i - d >= 0 && ok[i - d]) return i - d;
        if (i + d < FRAMES && ok[i + d]) return i + d;
      }
      return -1;
    }

    function draw(i: number, zoom: number) {
      if (!ctx) return;
      const n = nearest(i);
      if (n < 0 || !imgs[n]) return;
      const key = n + ":" + zoom.toFixed(4);
      if (key === lastDrawn) return;
      lastDrawn = key;
      const c = cover();
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(
        imgs[n]!,
        W / 2 - (c.iw * zoom) / 2,
        H / 2 - (c.ih * zoom) / 2,
        c.iw * zoom,
        c.ih * zoom
      );
      if (poster && poster.style.opacity !== "0") {
        poster.style.opacity = "0";
      }
    }

    let target = 0;
    let cur = 0;
    let lastCh = -2;
    let dir = 1;

    function rideP() {
      if (!ride) return 0;
      const r = ride.getBoundingClientRect();
      const tot = Math.max(1, ride.offsetHeight - H);
      return clamp(-r.top / tot);
    }

    function roll(el: HTMLElement | null, text: string) {
      if (!el) return;
      const old = el.querySelector<HTMLElement>("span:not(.out)");
      if (old && old.textContent === text) return;
      const s = document.createElement("span");
      s.textContent = text;
      const off = dir > 0 ? "100%" : "-100%";
      s.style.transform = `translateY(${off})`;
      s.style.opacity = "0";
      s.style.filter = "blur(6px)";
      el.appendChild(s);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          s.style.transform = "none";
          s.style.opacity = "1";
          s.style.filter = "none";
        })
      );
      if (old) {
        old.classList.add("out");
        old.style.transform = `translateY(${dir > 0 ? "-100%" : "100%"})`;
        old.style.opacity = "0";
        old.style.filter = "blur(6px)";
        window.setTimeout(() => old.remove(), 800);
      }
    }

    function setChapter(i: number) {
      if (i === lastCh) return;
      dir = i > lastCh ? 1 : -1;
      lastCh = i;
      const on = i >= 0;
      qs("#chap")?.classList.toggle("on", on);
      rail?.classList.toggle("on", on);
      railLinks.forEach((a, k) => a.classList.toggle("on", k === i));
      if (!on) return;
      const c = CH[i];
      roll(qs("#chNum"), String(i + 1).padStart(2, "0"));
      roll(qs("#chKick"), c.kick);
      roll(qs("#chTitle"), c.t);
      roll(qs("#chText"), c.d);
    }

    const intro = qs<HTMLElement>("#intro");
    const hint = qs<HTMLElement>(".scrollhint");
    const fin = qs<HTMLElement>("#fin");
    const shade = qs<HTMLElement>("#shade");
    const nav = qs("#nav");
    const prog = qs<HTMLElement>("#prog");

    function render(p: number) {
      const f = Math.round(p * (FRAMES - 1));
      const zoom =
        1 +
        0.06 * (1 - clamp(p / 0.06)) +
        0.04 * ease(clamp((p - FIN_AT) / (1 - FIN_AT)));
      draw(f, zoom);

      if (document.body.classList.contains("ready") && intro && hint) {
        const k = clamp((p - 0.004) / 0.04);
        intro.style.opacity = String(1 - k);
        intro.style.filter = `blur(${k * 10}px)`;
        intro.style.transform =
          window.innerWidth > 900
            ? `translateY(calc(-46% - ${k * 40}px))`
            : `translateY(${-k * 40}px)`;
        intro.style.pointerEvents = k > 0.5 ? "none" : "auto";
        hint.style.opacity = String(1 - clamp(p / 0.015));
      }

      let ch = -1;
      if (p >= CH[0].a && p < CH_END) {
        for (let i = CH.length - 1; i >= 0; i--) {
          if (p >= CH[i].a) {
            ch = i;
            break;
          }
        }
      }
      setChapter(ch);

      const fo = p >= FIN_AT;
      fin?.classList.toggle("on", fo);
      const fl = ease(clamp((p - FIN_AT) / 0.1));
      const fRect = qs<SVGRectElement>("#frameRect");
      const fSvg = qs<HTMLElement>("#frame");
      if (fRect) fRect.style.strokeDashoffset = String(frameLen * (1 - fl));
      if (fSvg) fSvg.style.opacity = fl > 0 ? "1" : "0";
      if (shade) {
        shade.style.opacity = String(
          1 - 0.45 * clamp((p - 0.08) / 0.04) + 0.45 * clamp((p - 0.8) / 0.05)
        );
      }

      const c = cover();
      TAGS.forEach((t, i) => {
        const el = tagEls[i];
        if (!el) return;
        const show = p >= t[3] && p <= t[4];
        el.classList.toggle("show", show);
        if (!show) return;
        const x0 = c.x + t[1] * c.iw;
        const y0 = c.y + t[2] * c.ih;
        const hw = el.offsetWidth / 2 + 8;
        el.style.left = clamp(x0, hw, W - hw) + "px";
        el.style.top =
          clamp(y0, 80, window.innerWidth <= 900 ? H * 0.6 : H - 20) + "px";
      });

      const y = window.scrollY;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      if (prog) prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      const pastHero = ride ? y > ride.offsetTop + ride.offsetHeight - vh * 1.05 : false;
      nav?.classList.toggle("solid", pastHero);
    }

    const burger = qs("#burger");
    const toggleMenu = () => document.body.classList.toggle("menu");
    burger?.addEventListener("click", toggleMenu);
    const menuLinks = Array.from(document.querySelectorAll("#menu a"));
    const closeMenu = () => document.body.classList.remove("menu");
    menuLinks.forEach((a) => a.addEventListener("click", closeMenu));

    window.addEventListener("resize", size);
    size();

    let rafId = 0;
    function loop() {
      target = rideP();
      cur = RM ? target : cur + (target - cur) * 0.09;
      if (Math.abs(target - cur) < 0.0002) cur = target;
      render(cur);
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", size);
      window.clearInterval(ldTick);
      window.clearTimeout(failsafeTimer);
      burger?.removeEventListener("click", toggleMenu);
      menuLinks.forEach((a) => a.removeEventListener("click", closeMenu));
      document.body.classList.remove("loading", "loaded", "ready", "menu");
    };
  }, []);

  return (
    <div id="top" className="hero-walkthrough-root">
      <div id="loader">
        <div className="half t" />
        <div className="half b" />
        <div className="box">
          <img className="lm" src="/logo-mark.webp" alt="" />
          <div className="nm">THENI SARAVANA CONSTRUCTION</div>
          <div className="bar">
            <i id="ldBar" />
          </div>
          <div className="pc" id="ldPc">
            0%
          </div>
        </div>
      </div>

      <div id="prog" />

      <header id="nav">
        <a className="brand" href="#top" aria-label="Theni Saravana Construction home">
          <span className="badge">
            <img src="/logo-mark.webp" alt="TS Logo" />
          </span>
          <span>
            <b>THENI SARAVANA</b>
            <small>CONSTRUCTION</small>
          </span>
        </a>
        <nav className="links" aria-label="Primary Navigation">
          {HERO_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="btn gold" href="#estimator">
          Get a Quote
        </a>
        <button className="burger" aria-label="Menu" id="burger" type="button">
          <i />
          <i />
          <i />
        </button>
      </header>

      <div id="menu">
        {HERO_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        <a href="#estimator">Get a Quote</a>
      </div>

      <div id="ride">
        <div id="stage">
          <img
            id="poster"
            src="/frames/f001.webp"
            alt="Modern home built by Theni Saravana Construction"
          />
          <canvas id="cv" />
          <div className="shade" id="shade" />
          <div className="vig" />

          <div className="layerUI" id="tags" />

          <div className="layerUI">
            <div id="intro">
              <div className="eyebrow ld">Seelayampatti · Theni · Tamil Nadu</div>
              <h1 className="h1">
                <span className="line">
                  <span>You Dream It,</span>
                </span>
                <span className="line">
                  <span>
                    <em>We Build It.</em>
                  </span>
                </span>
              </h1>
              <p className="ld d1">
                Architectural planning, construction and interiors under one roof. We build trust through quality, honesty and value.
              </p>
              <div className="cta ld d2">
                <a className="btn gold" href="#estimator">
                  Start Your Project{" "}
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M1 8h13M9 3l5 5-5 5" />
                  </svg>
                </a>
                <a className="btn ghost" href="#services">
                  Rooms & Services
                </a>
              </div>
            </div>

            <div className="scrollhint ld d4">
              <div className="mouse" />
              SCROLL TO WALK IN
            </div>

            <div id="chap">
              <div className="no">
                <span className="roll" id="chNum" />
                <span>/ 07</span>
                <span
                  style={{
                    width: 30,
                    height: 1.5,
                    background: "var(--gold)",
                    marginBottom: 5,
                  }}
                />
                <span
                  id="chKick"
                  className="roll"
                  style={{ height: "1.2em", width: 200 }}
                />
              </div>
              <h2 id="chTitle" />
              <p id="chText" />
            </div>

            <nav id="rail" aria-label="3D Walkthrough Chapters" />

            <div id="fin">
              <svg id="frame" preserveAspectRatio="none">
                <rect id="frameRect" x="1" y="1" />
              </svg>
              <img className="fl fx" src="/logo-mark.webp" alt="" />
              <h2 className="h1 fx">
                Your home,
                <br />
                <em>built end to end.</em>
              </h2>
              <p className="fx">Plan · Design · Build · Interiors · Renovation</p>
              <div className="cta fx">
                <a className="btn gold" href="#estimator">
                  Get Free Quote{" "}
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M1 8h13M9 3l5 5-5 5" />
                  </svg>
                </a>
                <a className="btn ghost" href="#services">
                  Explore All Rooms
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
