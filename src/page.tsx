"use client";

import { useState, useEffect, useRef } from "react";

/* ─── DATA ───────────────────────────────────────────────────── */

const stack = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  Backend: ["Node.js", "Express", "Python", "FastAPI", "Django"],
  "Базы данных": ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  Инфраструктура: ["Docker", "CI/CD", "Linux", "Nginx"],
};

const stackImageColors: Array<[string, string]> = [
  ["#5b8dee", "#8b72e0"],
  ["#38bdf8", "#34d399"],
  ["#f59e0b", "#f87171"],
  ["#a78bfa", "#fb7185"],
  ["#10b981", "#6ee7b7"],
];

const profile = {
  name: "meowhiks",
  email: "meowhiks@gmail.com",
  avatarSrc: "/avatar.png",
};

function getInitials(label: string) {
  const cleaned = label.replace(/[^a-zA-Z0-9]+/g, " ").trim();
  if (!cleaned) return "DEV";
  const parts = cleaned.split(/\s+/).filter(Boolean);
  return parts.slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "").join("");
}

function stackItemImage(item: string, dark: boolean) {
  const iconMapLight: Record<string, string> = {
    React: "/stack/react_light.svg",
    Express: "/stack/expressjs.svg",
    MySQL: "/stack/mysql-icon-light.svg",
    MongoDB: "/stack/mongodb-icon-light.svg",
    "Next.js": "/stack/nextjs_icon_dark.svg",
    TypeScript: "/stack/typescript.svg",
    "Tailwind CSS": "/stack/tailwindcss.svg",
    "Node.js": "/stack/nodejs.svg",
    Python: "/stack/python.svg",
    FastAPI: "/stack/fastapi.svg",
    Django: "/stack/django.svg",
    PostgreSQL: "/stack/postgresql.svg",
    Redis: "/stack/redis.svg",
    Docker: "/stack/docker.svg",
    Linux: "/stack/linux.svg",
    Nginx: "/stack/nginx.svg",
  };
  const iconMapDark: Record<string, string> = {
    ...iconMapLight,
    React: "/stack/react_dark.svg",
    Express: "/stack/expressjs_dark.svg",
    MySQL: "/stack/mysql-icon-dark.svg",
    MongoDB: "/stack/mongodb-icon-dark.svg",
  };
  const iconMap = dark ? iconMapDark : iconMapLight;
  if (item in iconMap) return iconMap[item];
  const hash = Array.from(item).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const [c1, c2] = stackImageColors[hash % stackImageColors.length];
  const initials = getInitials(item);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='${c1}'/><stop offset='1' stop-color='${c2}'/>
    </linearGradient></defs>
    <rect x='6' y='6' width='52' height='52' rx='16' fill='url(#g)'/>
    <text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle'
      font-family='ui-sans-serif,system-ui,sans-serif'
      font-size='17' font-weight='600' fill='rgba(255,255,255,0.95)'>${initials}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const projects = [
  {
    num: "01",
    title: "mini-kbp.site",
    tags: ["Python", "Next.js", "MySQL"],
    year: "2025",
    desc: "Веб-сервис для студентов Колледжа бизнеса и права (КБиП) в Минске.\nРасписание уроков, журнал успеваемости, форум и Telegram-бот с уведомлениями 24/7 — вместо кучи приложений в одной экосистеме.",
    url: "https://mini-kbp.site",
    icon: "/projects/mini-kbp.png",
  },
  {
    num: "02",
    title: "starlyplay.kz",
    tags: ["Python", "Next.js", "PostgreSQL"],
    year: "2025",
    desc: "Торговая площадка для игровых товаров, аккаунтов, предметов, валюты, услуг, ключей и скинов.\nПоддерживает игры вроде CS2, Dota 2, Roblox, а также приложения Telegram, Steam, Netflix и PUBG Mobile.",
    url: "https://starlyplay.kz",
    icon: "/projects/starlyplay.ico",
  },
];

const stats = [
  { n: "3+", label: "Года опыта" },
  { n: "40+", label: "Проектов" },
  { n: "100%", label: "Позитивный фидбек" },
  { n: "24/7", label: "На связи" },
];

/* ─── REVEAL ── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } },
      { threshold: 0.06 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, v };
}

function R({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const { ref, v } = useReveal();
  return (
    <div ref={ref} className={className} style={{
      opacity: v ? 1 : 0,
      transform: v ? "none" : "translateY(20px)",
      transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

/* ─── MAIN ── */
export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [fasOpen, setFasOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", msg: "" });
  const [submitState, setSubmitState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState("");
  const fasRef = useRef<HTMLDivElement | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const isDark = theme === "dark";

  const seo = {
    title: "meowhiks — Fullstack разработчик (Минск) | Портфолио",
    description:
      "Портфолио fullstack разработчика meowhiks из Минска: mini-kbp.site и starlyplay.kz. Стек: Python, Next.js, React, MySQL/PostgreSQL. Telegram-боты, SaaS и торговые платформы.",
    image: "/avatar.png",
    canonical: "/",
  };

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("theme") : null;
    if (saved === "dark" || saved === "light") setTheme(saved as "light" | "dark");
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    // SEO: title + ключевые meta (на случай, если браузер/краулер не возьмёт index.html целиком)
    document.title = seo.title;

    const upsertMeta = (selector: string, htmlContent: string) => {
      const el = document.querySelector(selector) as HTMLMetaElement | null;
      if (el) el.setAttribute("content", htmlContent);
      return el;
    };

    upsertMeta('meta[name="description"]', seo.description);
    upsertMeta('meta[property="og:title"]', seo.title);
    upsertMeta('meta[property="og:description"]', seo.description);
    upsertMeta('meta[property="og:image"]', seo.image);
    upsertMeta('meta[name="twitter:title"]', seo.title);
    upsertMeta('meta[name="twitter:description"]', seo.description);
    upsertMeta('meta[name="twitter:image"]', seo.image);

    const canonicalHref = seo.canonical || document.location.href;
    const canonical =
      document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (canonical) canonical.href = canonicalHref;
    else {
      const link = document.createElement("link");
      link.rel = "canonical";
      link.href = canonicalHref;
      document.head.appendChild(link);
    }
  }, []);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = ["about", "projects", "stack", "contact"];
      let cur = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 130) cur = id;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!fasOpen) return;
    const onDown = (e: MouseEvent) => {
      if (fasRef.current && e.target instanceof Node && !fasRef.current.contains(e.target)) setFasOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setFasOpen(false); };
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("mousedown", onDown); window.removeEventListener("keydown", onKey); };
  }, [fasOpen]);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.msg.trim()) {
      setSubmitState("error");
      setSubmitError("Заполни все поля перед отправкой.");
      return;
    }

    setSubmitState("sending");
    setSubmitError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.msg.trim(),
          source: "portfolio",
          sentAt: new Date().toISOString(),
        }),
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok || payload?.ok === false) {
        throw new Error(payload?.error || "Не удалось отправить сообщение.");
      }

      setSubmitState("success");
      setForm({ name: "", email: "", msg: "" });
    } catch (err) {
      setSubmitState("error");
      setSubmitError(err instanceof Error ? err.message : "Ошибка отправки.");
    }
  };

  const nav = [
    { id: "about", label: "Обо мне" },
    { id: "projects", label: "Проекты" },
    { id: "stack", label: "Стек" },
    { id: "contact", label: "Контакты" },
  ];

  const socials = [
    {
      iconSrcLight: "/stack/telegram.svg",
      iconSrcDark: "/stack/telegram.svg",
      label: "Telegram",
      sub: "@meowhiks",
      href: "https://t.me/meowhiks",
    },
    {
      iconSrcLight: "/stack/github_light.svg",
      iconSrcDark: "/stack/github_dark.svg",
      label: "GitHub",
      sub: "github.com/meowhiks",
      href: "https://github.com/meowhiks",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        // Schema.org structured data for SEO
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            image: [profile.avatarSrc],
            url: seo.canonical,
            email: profile.email,
            jobTitle: "Fullstack разработчик",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Минск",
              addressCountry: "BY",
            },
            sameAs: socials.map((s) => s.href),
            knowsAbout: [
              "Python",
              "Next.js",
              "React",
              "MySQL",
              "PostgreSQL",
              "Telegram Bots",
              "SaaS",
            ],
          }),
        }}
      />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Geist+Mono:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg:        #f5f4f0;
          --bg2:       #ececea;
          --surface:   #ffffff;
          --border:    rgba(0,0,0,0.07);
          --border2:   rgba(0,0,0,0.12);
          --text:      #1a1916;
          --text2:     #6a6760;
          --text3:     #a5a19b;
          --accent:    #4f72e3;
          --accent-d:  #3a5dd0;
          --accent-bg: rgba(79,114,227,0.07);
          --accent-bd: rgba(79,114,227,0.22);
          --shadow:    rgba(0,0,0,0.06);
          --nav-bg:    rgba(245,244,240,0.88);
        }
        [data-theme='dark'] {
          --bg:        #131211;
          --bg2:       #1b1a18;
          --surface:   #1e1c1a;
          --border:    rgba(255,255,255,0.07);
          --border2:   rgba(255,255,255,0.12);
          --text:      #e6e3dc;
          --text2:     #888480;
          --text3:     #52504c;
          --accent:    #7898f0;
          --accent-d:  #6080e8;
          --accent-bg: rgba(120,152,240,0.09);
          --accent-bd: rgba(120,152,240,0.24);
          --shadow:    rgba(0,0,0,0.22);
          --nav-bg:    rgba(19,18,17,0.90);
        }

        html { scroll-behavior: smooth; }
        body {
          font-family: 'Raleway', sans-serif;
          background: var(--bg); color: var(--text);
          font-size: 15px; line-height: 1.6;
          -webkit-font-smoothing: antialiased;
        }
        ::selection { background: var(--accent); color: #fff; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 8px; }

        /* NAV */
        .nav-fixed {
          position: fixed; top: 0; left: 0; right: 0; z-index: 200;
          height: 64px; transition: all 0.4s cubic-bezier(.22,1,.36,1);
        }
        .nav-fixed.scrolled {
          top: 8px; left: 50%; right: auto; transform: translateX(-50%);
          width: min(700px, calc(100% - 24px));
          height: 50px; border-radius: 14px;
          background: var(--nav-bg);
          backdrop-filter: blur(18px) saturate(180%);
          border: 1px solid var(--border2);
          box-shadow: 0 8px 32px var(--shadow);
        }
        .nav-in {
          max-width: 1100px; margin: 0 auto; padding: 0 20px;
          height: 100%; display: flex; align-items: center; justify-content: space-between;
        }
        .logo {
          font-family: 'Raleway', sans-serif; font-weight: 600; font-size: 15px;
          letter-spacing: -0.01em; color: var(--text);
          background: none; border: none; cursor: pointer;
          display: flex; align-items: center; gap: 8px; padding: 0;
        }
        .logo-dot {
          width: 7px; height: 7px; border-radius: 50%; background: var(--accent);
          animation: dotpulse 3s ease-in-out infinite;
        }
        @keyframes dotpulse { 0%,100%{opacity:1;transform:scale(1);}50%{opacity:.3;transform:scale(.5);} }
        .nav-links { display: flex; gap: 2px; list-style: none; }
        .nav-links button {
          background: none; border: none; cursor: pointer;
          font-family: 'Raleway', sans-serif; font-size: 14px; font-weight: 500;
          color: var(--text2); padding: 6px 14px; border-radius: 8px;
          transition: color .15s, background .15s;
        }
        .nav-links button:hover { color: var(--text); background: var(--bg2); }
        .nav-links button.act { color: var(--accent); background: var(--accent-bg); }
        .hbg {
          display: none; background: none; border: none; cursor: pointer;
          padding: 8px; flex-direction: column; gap: 5px;
        }
        .hbg span { display: block; width: 22px; height: 1.5px; background: var(--text); border-radius: 2px; transition: all .28s; }
        .hbg.open span:nth-child(1) { transform: rotate(45deg) translate(4.5px, 4.5px); }
        .hbg.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .hbg.open span:nth-child(3) { transform: rotate(-45deg) translate(4.5px, -4.5px); }

        /* MOBILE MENU */
        .mmenu {
          position: fixed; inset: 0; z-index: 199; background: var(--bg);
          display: flex; flex-direction: column; justify-content: center;
          padding: 32px 24px; gap: 4px;
          opacity: 0; pointer-events: none; transition: opacity .22s ease;
        }
        .mmenu.open { opacity: 1; pointer-events: all; }
        .mmenu-nav { display: flex; flex-direction: column; gap: 0; }
        .mmenu-nav button {
          background: none; border: none; cursor: pointer; text-align: left;
          font-family: 'Raleway', sans-serif; font-size: 1.9rem; font-weight: 600;
          letter-spacing: -0.02em; color: var(--text);
          padding: 12px 0; border-bottom: 1px solid var(--border);
          transition: color .15s, padding-left .18s;
        }
        .mmenu-nav button:hover { color: var(--accent); padding-left: 6px; }
        .mmenu-footer { margin-top: 28px; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
        .mmenu-social {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 8px 14px; border-radius: 9px;
          background: var(--surface); border: 1px solid var(--border);
          text-decoration: none; font-size: 13px; font-weight: 500;
          color: var(--text2); transition: all .15s;
        }
        .mmenu-social-icon {
          width: 16px;
          height: 16px;
          object-fit: contain;
          flex-shrink: 0;
          pointer-events: none;
          user-select: none;
        }
        .mmenu-social:hover { color: var(--text); border-color: var(--border2); }
        .mmenu-theme {
          margin-left: auto; background: var(--surface); border: 1px solid var(--border);
          border-radius: 9px; padding: 8px 14px; cursor: pointer;
          font-size: 13px; color: var(--text2); font-family: 'Raleway', sans-serif;
          font-weight: 500; transition: all .15s;
        }
        .mmenu-theme:hover { color: var(--text); border-color: var(--border2); }

        /* HERO */
        #hero {
          min-height: 100svh; background: var(--surface);
          display: flex; flex-direction: column; justify-content: flex-end;
          padding: 80px 20px 72px; position: relative; overflow: hidden;
        }
        .hero-glow {
          position: absolute; pointer-events: none; top: -15%; right: -5%;
          width: 55vw; height: 55vw; max-width: 640px; max-height: 640px;
          border-radius: 50%;
          background: radial-gradient(circle, var(--accent-bg) 0%, transparent 68%);
          filter: blur(2px);
        }
        .hero-in { max-width: 1100px; margin: 0 auto; width: 100%; position: relative; }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--accent-bg); color: var(--accent);
          font-size: 12px; font-weight: 500; padding: 5px 12px; border-radius: 20px;
          margin-bottom: 28px; border: 1px solid var(--accent-bd);
        }
        .hero-badge-dot {
          width: 6px; height: 6px; border-radius: 50%; background: var(--accent);
          animation: dotpulse 2.5s ease-in-out infinite;
        }
        .hero-h {
          font-family: 'Raleway', sans-serif;
          font-size: clamp(2.6rem, 6.5vw, 6.5rem);
          font-weight: 300; line-height: 1.08; letter-spacing: -0.025em;
          color: var(--text); margin-bottom: 36px;
        }
        .hero-h strong { font-weight: 600; }
        .hero-h em { font-style: italic; color: var(--accent); font-weight: 300; }
        .hero-row {
          display: flex; align-items: flex-end; justify-content: space-between;
          gap: 28px; flex-wrap: wrap;
        }
        .hero-p { max-width: 420px; font-size: 15px; color: var(--text2); line-height: 1.8; font-weight: 400; }
        .hero-btns { display: flex; gap: 8px; flex-shrink: 0; flex-wrap: wrap; }
        .btn-p {
          padding: 11px 22px; background: var(--accent); color: #fff;
          font-family: 'Raleway', sans-serif; font-size: 14px; font-weight: 600;
          border: none; border-radius: 10px; cursor: pointer;
          transition: background .18s, transform .18s, box-shadow .18s;
        }
        .btn-p:hover { background: var(--accent-d); transform: translateY(-1px); box-shadow: 0 8px 24px var(--accent-bg); }
        .btn-g {
          padding: 11px 22px; background: transparent; color: var(--text2);
          font-family: 'Raleway', sans-serif; font-size: 14px; font-weight: 500;
          border: 1px solid var(--border2); border-radius: 10px; cursor: pointer;
          transition: all .18s;
        }
        .btn-g:hover { color: var(--text); background: var(--bg2); border-color: var(--text3); }

        /* SHARED */
        .wrap { max-width: 1100px; margin: 0 auto; padding: 0 20px; }
        .sec { padding: 88px 0; }
        .sec-eyebrow {
          font-family: 'Geist Mono', monospace; font-size: 11px; font-weight: 500;
          letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent);
          margin-bottom: 14px; display: flex; align-items: center; gap: 10px;
        }
        .sec-eyebrow::before { content:''; display:block; width:28px; height:1px; background: var(--accent); }
        .sec-h {
          font-family: 'Raleway', sans-serif;
          font-size: clamp(1.9rem, 3.8vw, 3.2rem); font-weight: 300;
          color: var(--text); letter-spacing: -0.02em; line-height: 1.12;
        }
        .sec-h strong { font-weight: 600; }
        .sec-h em { font-style: italic; color: var(--accent); font-weight: 300; }

        /* ABOUT */
        #about { background: var(--bg); }
        .about-grid { display: grid; grid-template-columns: 1.15fr 1fr; gap: 72px; align-items: start; margin-top: 52px; }
        .about-text { font-size: 15px; color: var(--text2); line-height: 1.85; font-weight: 400; }
        .about-text p + p { margin-top: 14px; }
        .about-text strong { color: var(--text); font-weight: 600; }
        .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .stat-card {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 14px; padding: 22px 18px;
          transition: border-color .2s, transform .2s, box-shadow .2s;
        }
        .stat-card:hover { border-color: var(--accent-bd); transform: translateY(-2px); box-shadow: 0 8px 24px var(--shadow); }
        .stat-n { font-family: 'Raleway', sans-serif; font-size: 2.6rem; font-weight: 300; letter-spacing: -0.03em; color: var(--accent); line-height: 1; margin-bottom: 4px; }
        .stat-l { font-size: 12px; color: var(--text3); font-weight: 500; }

        /* PROJECTS */
        #projects { background: var(--surface); }
        .projects-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 44px; }
        .project-card {
          border: 1px solid var(--border); border-radius: 16px;
          padding: 28px 24px; background: var(--bg);
          transition: border-color .25s, transform .25s, box-shadow .25s;
        }
        .project-card:hover { border-color: var(--accent-bd); transform: translateY(-3px); box-shadow: 0 16px 48px var(--shadow); }
        .proj-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
        .proj-num { font-family: 'Geist Mono', monospace; font-size: 11px; font-weight: 500; letter-spacing: .08em; color: var(--text3); }
        .proj-year { font-family: 'Geist Mono', monospace; font-size: 11px; color: var(--text3); }
        .proj-icon-wrap {
          width: 48px; height: 48px; border-radius: 12px;
          background: var(--surface); border: 1px solid var(--border);
          display: flex; align-items: center; justify-content: center; margin-bottom: 18px;
        }
        .proj-icon-img { width: 28px; height: 28px; object-fit: contain; }
        .proj-title { font-family: 'Raleway', sans-serif; font-size: 1.4rem; font-weight: 600; letter-spacing: -0.02em; color: var(--text); margin-bottom: 10px; }
        .proj-title-link { color: inherit; text-decoration: none; transition: color .15s; }
        .proj-title-link:hover { color: var(--accent); }
        .proj-desc { font-size: 14px; color: var(--text2); line-height: 1.75; margin-bottom: 20px; }
        .proj-tags { display: flex; flex-wrap: wrap; gap: 7px; }
        .proj-tag {
          display: inline-flex; align-items: center; gap: 6px;
          font-family: 'Geist Mono', monospace; font-size: 11px; color: var(--text2);
          background: var(--surface); border: 1px solid var(--border);
          padding: 5px 10px; border-radius: 7px;
          transition: border-color .15s, color .15s, background .15s;
        }
        .proj-tag:hover { border-color: var(--accent-bd); color: var(--accent); background: var(--accent-bg); }
        .proj-tag img { width: 14px; height: 14px; border-radius: 3px; object-fit: contain; }

        /* STACK */
        #stack { background: var(--bg); }
        .stack-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-top: 44px; }
        .stack-col { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 20px 16px; transition: border-color .2s; }
        .stack-col:hover { border-color: var(--accent-bd); }
        .stack-col-h { font-family: 'Geist Mono', monospace; font-size: 10px; font-weight: 500; letter-spacing: .12em; text-transform: uppercase; color: var(--accent); margin-bottom: 14px; }
        .stack-items { display: flex; flex-direction: column; gap: 4px; }
        .stack-item {
          display: flex; align-items: center; gap: 9px;
          font-size: 13px; font-weight: 500; color: var(--text2);
          padding: 9px 10px; border-radius: 9px; background: var(--bg);
          transition: background .15s, color .15s; cursor: default;
        }
        .stack-item:hover { background: var(--accent-bg); color: var(--accent); }
        .stack-item img { width: 26px; height: 26px; border-radius: 7px; flex-shrink: 0; object-fit: contain; }
        .stack-txt { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

        /* CONTACT */
        #contact { background: var(--surface); }
        .contact-grid { display: grid; grid-template-columns: 1fr 1.45fr; gap: 72px; align-items: start; margin-top: 52px; }
        .contact-desc { margin-top: 14px; font-size: 15px; color: var(--text2); line-height: 1.8; }
        .contact-links { display: flex; flex-direction: column; gap: 6px; margin-top: 24px; }
        .c-link {
          display: flex; align-items: center; gap: 12px;
          padding: 13px 14px; border-radius: 12px; text-decoration: none;
          border: 1px solid var(--border); background: var(--bg);
          transition: border-color .15s, transform .15s;
        }
        .c-link:hover { border-color: var(--accent-bd); transform: translateX(3px); }
        .c-icon { width: 36px; height: 36px; border-radius: 9px; background: var(--surface); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .c-icon-img { width: 18px; height: 18px; object-fit: contain; user-select: none; pointer-events: none; }
        .c-info { display: flex; flex-direction: column; gap: 1px; }
        .c-label { font-family: 'Geist Mono', monospace; font-size: 10px; letter-spacing: .09em; text-transform: uppercase; color: var(--text3); }
        .c-val { font-size: 14px; font-weight: 600; color: var(--text); }
        .form-box { background: var(--bg); border: 1px solid var(--border); border-radius: 18px; padding: 32px; }
        .form-inner { display: flex; flex-direction: column; gap: 14px; }
        .form-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .fg { display: flex; flex-direction: column; gap: 6px; }
        .fg label { font-family: 'Geist Mono', monospace; font-size: 10px; font-weight: 500; letter-spacing: .1em; text-transform: uppercase; color: var(--text3); }
        .fg input, .fg textarea {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 9px; padding: 11px 13px;
          font-family: 'Raleway', sans-serif; font-size: 14px; color: var(--text); outline: none;
          transition: border-color .15s, box-shadow .15s;
        }
        .fg input:focus, .fg textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-bg); }
        .fg input::placeholder, .fg textarea::placeholder { color: var(--text3); }
        .fg textarea { resize: none; }
        .form-submit {
          width: 100%; padding: 13px; background: var(--accent); color: #fff;
          font-family: 'Raleway', sans-serif; font-size: 14px; font-weight: 600;
          border: none; border-radius: 9px; cursor: pointer; margin-top: 2px;
          transition: background .18s, transform .18s;
        }
        .form-submit:hover { background: var(--accent-d); transform: translateY(-1px); }
        .form-submit:disabled { opacity: .72; cursor: wait; transform: none; }
        .form-note { font-family: 'Geist Mono', monospace; font-size: 10px; color: var(--text3); text-align: center; letter-spacing: .04em; }
        .form-note.ok { color: #16a34a; }
        .form-note.err { color: #dc2626; }

        /* FAB / FAS */
        .fab-wrap { position: fixed; right: 16px; bottom: 16px; z-index: 300; display: flex; flex-direction: column; align-items: flex-end; gap: 8px; }
        .fab-btn {
          width: 50px; height: 50px; border-radius: 14px; border: none; cursor: pointer;
          background: var(--accent); color: #fff;
          box-shadow: 0 8px 32px rgba(79,114,227,0.28);
          transition: transform .2s cubic-bezier(.34,1.56,.64,1);
          display: flex; align-items: center; justify-content: center; font-size: 19px;
          font-family: 'Raleway', sans-serif; font-weight: 600;
        }
        .fab-btn:hover { transform: scale(1.08); }
        .fas-sheet {
          width: 256px; background: var(--surface);
          border: 1px solid var(--border2); border-radius: 16px; overflow: hidden;
          box-shadow: 0 16px 56px var(--shadow);
          animation: fasIn .18s cubic-bezier(.22,1,.36,1) both;
        }
        @keyframes fasIn { from{opacity:0;transform:translateY(8px) scale(0.97);}to{opacity:1;transform:none;} }
        .fas-profile { display: flex; align-items: center; gap: 10px; padding: 14px 14px 12px; border-bottom: 1px solid var(--border); }
        .fas-avatar { width: 38px; height: 38px; border-radius: 10px; object-fit: cover; background: var(--bg); }
        .fas-name { font-size: 13px; font-weight: 600; color: var(--text); }
        .fas-email { font-family: 'Geist Mono', monospace; font-size: 10px; color: var(--text3); margin-top: 1px; }
        .fas-links { padding: 8px; display: flex; flex-direction: column; gap: 2px; }
        .fas-link { display: flex; align-items: center; gap: 10px; padding: 10px; border-radius: 10px; text-decoration: none; transition: background .15s; }
        .fas-link:hover { background: var(--bg); }
        .fas-link-icon { width: 30px; height: 30px; border-radius: 8px; background: var(--accent-bg); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .fas-link-icon-img { width: 16px; height: 16px; object-fit: contain; user-select: none; pointer-events: none; }
        .fas-link-info { display: flex; flex-direction: column; gap: 1px; line-height: 1.2; flex: 1; }
        .fas-link-title { font-size: 13px; font-weight: 600; color: var(--text); }
        .fas-link-sub { font-family: 'Geist Mono', monospace; font-size: 10px; color: var(--text3); }
        .fas-link-arrow { font-size: 12px; color: var(--text3); }
        .fas-actions { border-top: 1px solid var(--border); padding: 8px; display: flex; flex-direction: column; gap: 4px; }
        .fas-action-btn {
          width: 100%; padding: 9px 10px; border-radius: 9px; border: none;
          background: transparent; cursor: pointer; font-family: 'Raleway', sans-serif;
          font-size: 13px; font-weight: 500; color: var(--text2); text-align: left;
          display: flex; align-items: center; gap: 8px; transition: background .15s, color .15s;
        }
        .fas-action-btn:hover { background: var(--bg); color: var(--text); }

        /* FOOTER */
        footer { background: var(--bg); border-top: 1px solid var(--border); padding: 24px 20px; }
        .foot-in { max-width: 1100px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
        .foot-l { font-family: 'Geist Mono', monospace; font-size: 11px; color: var(--text3); }
        .foot-links { display: flex; gap: 20px; }
        .foot-links a { font-family: 'Geist Mono', monospace; font-size: 11px; color: var(--text3); text-decoration: none; transition: color .15s; }
        .foot-links a:hover { color: var(--accent); }

        /* ANIMS */
        @keyframes fadeUp { from{opacity:0;transform:translateY(22px);}to{opacity:1;transform:none;} }
        .a1 { animation: fadeUp .7s ease .05s both; }
        .a2 { animation: fadeUp .7s ease .18s both; }
        .a3 { animation: fadeUp .7s ease .34s both; }

        /* MOBILE */
        @media (max-width: 860px) {
          .nav-links { display: none; }
          .hbg { display: flex; }
          .about-grid { grid-template-columns: 1fr; gap: 40px; }
          .contact-grid { grid-template-columns: 1fr; gap: 36px; }
          .projects-grid { grid-template-columns: 1fr; }
          .stack-grid { grid-template-columns: 1fr 1fr; }
          .form-row2 { grid-template-columns: 1fr; }
          .sec { padding: 64px 0; }
          #hero { padding: 72px 20px 60px; }
        }
        @media (max-width: 520px) {
          .stack-grid { grid-template-columns: 1fr; }
          .stats-grid { grid-template-columns: 1fr 1fr; }
          .hero-row { flex-direction: column; align-items: flex-start; gap: 20px; }
          .hero-btns { width: 100%; }
          .btn-p, .btn-g { flex: 1; text-align: center; }
          .hero-h { font-size: clamp(2rem, 12vw, 3rem); }
          .sec { padding: 52px 0; }
          .form-box { padding: 22px 16px; }
          .sec-h { font-size: clamp(1.6rem, 8vw, 2.4rem); }
          .stat-n { font-size: 2.2rem; }
          .project-card { padding: 20px 16px; }
          .fas-sheet { width: calc(100vw - 32px); }
          .fab-wrap { right: 12px; bottom: 12px; }
          .about-grid { gap: 32px; }
          .contact-grid { gap: 28px; }
        }
      `}</style>

      {/* NAV */}
      <div className={`nav-fixed${scrolled ? " scrolled" : ""}`}>
        <div className="nav-in">
          <button className="logo" onClick={() => go("hero")}>
            <span className="logo-dot" />
            Fullstack Dev
          </button>
          <ul className="nav-links">
            {nav.map((l) => (
              <li key={l.id}>
                <button onClick={() => go(l.id)} className={active === l.id ? "act" : ""}>{l.label}</button>
              </li>
            ))}
          </ul>
          <button className={`hbg${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(v => !v)} aria-label="Меню">
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div className={`mmenu${menuOpen ? " open" : ""}`}>
        <div className="mmenu-nav">
          {nav.map((l) => (
            <button key={l.id} onClick={() => go(l.id)}>{l.label}</button>
          ))}
        </div>
        <div className="mmenu-footer">
          {socials.map((s) => (
            <a key={s.label} href={s.href} className="mmenu-social" target="_blank" rel="noreferrer">
              <img
                className="mmenu-social-icon"
                src={isDark ? s.iconSrcDark : s.iconSrcLight}
                alt={s.label}
                loading="lazy"
              />
              {s.label}
            </a>
          ))}
          <button className="mmenu-theme" onClick={() => setTheme(t => t === "dark" ? "light" : "dark")}>
            {isDark ? "☀️ Светлая" : "🌙 Тёмная"}
          </button>
        </div>
      </div>

      {/* HERO */}
      <section id="hero">
        <div className="hero-glow" />
        <div className="hero-in wrap">
          <div className="hero-badge a1">
            <span className="hero-badge-dot" />
            Доступен для новых проектов
          </div>
          <h1 className="hero-h a2">
            Fullstack разработчик <br />
            <em>от идеи</em> до <strong>продакшна.</strong>
          </h1>
          <div className="hero-row a3">
            <p className="hero-p">
              3+ года коммерческого опыта. Фронтенд, бэкенд, инфраструктура — строю продукты самостоятельно и в команде. Чистый код, быстрый результат.
            </p>
            <div className="hero-btns">
              <button className="btn-p" onClick={() => go("projects")}>Смотреть проекты</button>
              <button className="btn-g" onClick={() => go("contact")}>Написать</button>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="wrap sec">
          <R><span className="sec-eyebrow">Обо мне</span></R>
          <div className="about-grid">
            <div>
              <R delay={90}>
                <h2 className="sec-h">
                  Простые решения<br />для <em>сложных задач</em>
                </h2>
              </R>
              <R delay={160}>
                <div className="about-text" style={{ marginTop: 24 }}>
                  <p>Fullstack-разработчик с <strong>3+ годами</strong> коммерческого опыта. Работаю на стыке фронтенда, бэкенда и инфраструктуры — от идеи и архитектуры до деплоя в продакшн.</p>
                  <p>Строил проекты самостоятельно и в команде: <strong>SaaS-приложения</strong>, e-commerce платформы, Telegram-боты, REST API и дашборды.</p>
                  <p>Пишу чистый, поддерживаемый код и слежу за тем, чтобы продукт работал быстро и надёжно — не только в демо, но и под реальной нагрузкой.</p>
                </div>
              </R>
            </div>
            <R delay={200}>
              <div className="stats-grid">
                {stats.map((s) => (
                  <div key={s.label} className="stat-card">
                    <div className="stat-n">{s.n}</div>
                    <div className="stat-l">{s.label}</div>
                  </div>
                ))}
              </div>
            </R>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div className="wrap sec">
          <R><span className="sec-eyebrow">Портфолио</span></R>
          <R delay={80}><h2 className="sec-h" style={{ marginTop: 4 }}>Избранные <em>работы</em></h2></R>
          <div className="projects-grid">
            {projects.map((p, i) => (
              <R key={p.num} delay={100 + i * 65}>
                <div className="project-card">
                  <div className="proj-top">
                    <span className="proj-num">{p.num}</span>
                    <span className="proj-year">{p.year}</span>
                  </div>
                  <div className="proj-icon-wrap">
                    <img className="proj-icon-img" src={p.icon} alt={p.title} loading="lazy" />
                  </div>
                  <div className="proj-title">
                    <a href={p.url} target="_blank" rel="noreferrer" className="proj-title-link">
                      {p.title} ↗
                    </a>
                  </div>
                  <div className="proj-desc" style={{ whiteSpace: "pre-line" }}>{p.desc}</div>
                  <div className="proj-tags">
                    {p.tags.map((t) => (
                      <span key={t} className="proj-tag">
                        <img src={stackItemImage(t, isDark)} alt={t} loading="lazy" />
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </R>
            ))}
          </div>
        </div>
      </section>

      {/* STACK */}
      <section id="stack">
        <div className="wrap sec">
          <R><span className="sec-eyebrow">Стек</span></R>
          <R delay={80}><h2 className="sec-h" style={{ marginTop: 4 }}>Технологический <em>стек</em></h2></R>
          <div className="stack-grid">
            {Object.entries(stack).map(([cat, items], i) => (
              <R key={cat} delay={100 + i * 55}>
                <div className="stack-col">
                  <div className="stack-col-h">{cat}</div>
                  <div className="stack-items">
                    {items.map((item) => (
                      <div key={item} className="stack-item" title={item}>
                        <img src={stackItemImage(item, isDark)} alt={item} loading="lazy" />
                        <span className="stack-txt">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </R>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="wrap sec">
          <R><span className="sec-eyebrow">Контакты</span></R>
          <div className="contact-grid">
            <div>
              <R delay={80}>
                <h2 className="sec-h">Давайте работать<br /><em>вместе.</em></h2>
              </R>
              <R delay={150}>
                <p className="contact-desc">
                  Открыт для фриланс-проектов, долгосрочного сотрудничества и интересных задач.
                </p>
                <div className="contact-links">
                  {socials.map((c) => (
                    <a key={c.label} href={c.href} className="c-link" target="_blank" rel="noreferrer">
                      <div className="c-icon">
                        <img
                          className="c-icon-img"
                          src={isDark ? c.iconSrcDark : c.iconSrcLight}
                          alt={c.label}
                          loading="lazy"
                        />
                      </div>
                      <div className="c-info">
                        <span className="c-label">{c.label}</span>
                        <span className="c-val">{c.sub}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </R>
            </div>
            <R delay={200}>
              <div className="form-box">
                <form className="form-inner" onSubmit={handleContactSubmit}>
                  <div className="form-row2">
                    <div className="fg">
                      <label>Имя</label>
                      <input type="text" placeholder="Ваше имя" value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} />
                    </div>
                    <div className="fg">
                      <label>Email</label>
                      <input type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))} />
                    </div>
                  </div>
                  <div className="fg">
                    <label>Сообщение</label>
                    <textarea rows={5} placeholder="Расскажите о проекте..." value={form.msg} onChange={(e) => setForm(f => ({ ...f, msg: e.target.value }))} />
                  </div>
                  <button type="submit" className="form-submit" disabled={submitState === "sending"}>
                    {submitState === "sending" ? "Отправляю..." : "Давайте делать"}
                  </button>
                  {submitState === "success" && (
                    <div className="form-note ok">Сообщение отправлено в Telegram.</div>
                  )}
                  {submitState === "error" && (
                    <div className="form-note err">{submitError || "Ошибка отправки."}</div>
                  )}
                </form>
              </div>
            </R>
          </div>
        </div>
      </section>

      {/* FAB / FAS */}
      <div className="fab-wrap" ref={fasRef}>
        {fasOpen && (
          <div className="fas-sheet" role="dialog" aria-label="Контакты">
            <div className="fas-profile">
              <img className="fas-avatar" src={profile.avatarSrc} alt={profile.name} loading="lazy" />
              <div>
                <div className="fas-name">{profile.name}</div>
                <div className="fas-email">{profile.email}</div>
              </div>
            </div>
            <div className="fas-links">
              {socials.map((s) => (
                <a
                  key={s.label}
                  className="fas-link"
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setFasOpen(false)}
                >
                  <span className="fas-link-icon">
                    <img
                      className="fas-link-icon-img"
                      src={isDark ? s.iconSrcDark : s.iconSrcLight}
                      alt={s.label}
                      loading="lazy"
                    />
                  </span>
                  <span className="fas-link-info">
                    <span className="fas-link-title">{s.label}</span>
                    <span className="fas-link-sub">{s.sub}</span>
                  </span>
                  <span className="fas-link-arrow">↗</span>
                </a>
              ))}
            </div>
            <div className="fas-actions">
              <button className="fas-action-btn" onClick={() => setTheme(t => t === "dark" ? "light" : "dark")}>
                {isDark ? "☀️" : "🌙"}&nbsp; {isDark ? "Светлая тема" : "Тёмная тема"}
              </button>
              <button className="fas-action-btn" onClick={() => { setFasOpen(false); go("hero"); }}>
                ↑&nbsp; Наверх
              </button>
            </div>
          </div>
        )}
        <button
          className="fab-btn"
          aria-label="Открыть контакты"
          onClick={() => { setMenuOpen(false); setFasOpen(v => !v); }}
        >
          @
        </button>
      </div>

      {/* FOOTER */}
      <footer>
        <div className="foot-in">
          <span className="foot-l">© 2026 — meowhiks</span>
          <div className="foot-links">
              <a href="https://github.com/meowhiks" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://t.me/meowhiks" target="_blank" rel="noreferrer">Telegram</a>
          </div>
        </div>
      </footer>
    </>
  );
}