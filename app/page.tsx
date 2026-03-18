"use client";

import { useEffect, useRef, useState } from "react";
import {
  Landmark,
  Bot,
  Zap,
  BarChart3,
  Link2,
  LayoutDashboard,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import type { ReactNode } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  opacity: number;
  color: string;
}

interface Orb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [email, setEmail] = useState("");

  // ── Canvas particle + orb effect ───────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const setSize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    setSize();
    window.addEventListener("resize", setSize);

    const W = () => canvas.width;
    const H = () => canvas.height;

    const rand = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const particles: Particle[] = Array.from({ length: 90 }, () => ({
      x: rand(0, W()),
      y: rand(0, H()),
      vx: rand(-0.35, 0.35),
      vy: rand(-0.35, 0.35),
      r: rand(0.4, 2),
      opacity: rand(0.08, 0.55),
      color: Math.random() > 0.72 ? "#00ff94" : "#ffffff",
    }));

    const orbs: Orb[] = [
      { x: W() * 0.15, y: H() * 0.3, vx: 0.11, vy: 0.07, r: 200, color: "#00ff94" },
      { x: W() * 0.85, y: H() * 0.55, vx: -0.09, vy: 0.1, r: 260, color: "#0055ff" },
      { x: W() * 0.5, y: H() * 0.85, vx: 0.07, vy: -0.09, r: 180, color: "#7700ff" },
    ];

    let raf: number;

    const draw = () => {
      const w = W();
      const h = H();
      ctx.clearRect(0, 0, w, h);

      // floating orbs
      for (const orb of orbs) {
        orb.x += orb.vx;
        orb.y += orb.vy;
        if (orb.x < -orb.r) orb.x = w + orb.r;
        else if (orb.x > w + orb.r) orb.x = -orb.r;
        if (orb.y < -orb.r) orb.y = h + orb.r;
        else if (orb.y > h + orb.r) orb.y = -orb.r;

        const g = ctx.createRadialGradient(
          orb.x, orb.y, 0,
          orb.x, orb.y, orb.r
        );
        g.addColorStop(0, orb.color + "18");
        g.addColorStop(0.5, orb.color + "08");
        g.addColorStop(1, orb.color + "00");
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      }

      // particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        else if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        else if (p.y > h) p.y = 0;

        const hex = Math.floor(p.opacity * 255)
          .toString(16)
          .padStart(2, "0");
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + hex;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", setSize);
      cancelAnimationFrame(raf);
    };
  }, []);

  // ── Scroll fade-up observer ─────────────────────────────────────────────────
  useEffect(() => {
    const els = document.querySelectorAll(".fade-up");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const iconProps = { size: 22, strokeWidth: 1.5, color: "var(--accent)" };

  const features: { icon: ReactNode; title: string; desc: string; delay: string }[] = [
    {
      icon: <Landmark {...iconProps} />,
      title: "All Your Banks, One Dashboard",
      desc: "Link every Nigerian bank account and see all balances and transactions in one clean, unified view. No more app-switching.",
      delay: "0s",
    },
    {
      icon: <Bot {...iconProps} />,
      title: "KairoAI",
      desc: "Your personal AI money assistant that deeply understands your spending patterns and delivers real, actionable insights tailored to you.",
      delay: "0.1s",
    },
    {
      icon: <Zap {...iconProps} />,
      title: "Instant Transfers & Bill Payments",
      desc: "Send money to anyone and pay all your bills without switching apps. Fast, secure, and always available whenever you need it.",
      delay: "0.2s",
    },
    {
      icon: <BarChart3 {...iconProps} />,
      title: "Budgets & Debt Tracking",
      desc: "Set smart budgets, track every naira, and stay on top of your financial goals with intelligent debt management tools.",
      delay: "0.3s",
    },
  ];

  const stepIconProps = { size: 24, strokeWidth: 1.5, color: "var(--accent)" };

  const steps: { icon: ReactNode; title: string; desc: string }[] = [
    {
      icon: <Link2 {...stepIconProps} />,
      title: "Connect Your Banks",
      desc: "Securely link all your Nigerian bank accounts in under a minute. We support every major bank.",
    },
    {
      icon: <LayoutDashboard {...stepIconProps} />,
      title: "Get Your Full Picture",
      desc: "See every account, every transaction, and your complete net worth in one beautiful dashboard.",
    },
    {
      icon: <Sparkles {...stepIconProps} />,
      title: "Let KairoAI Guide You",
      desc: "Your AI financial assistant analyzes your money and gives you smart, personalized advice.",
    },
  ];

  return (
    <main>
      {/* ── Nav ── */}
      <nav className="nav">
        <a href="#hero" className="nav-logo">
          Kai<span>ro</span>
        </a>
        <ul className="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#how-it-works">How it works</a></li>
        </ul>
        <a href="#waitlist" className="nav-cta">
          Join Waitlist
        </a>
      </nav>

      {/* ── Hero ── */}
      <section className="hero" id="hero">
        <canvas ref={canvasRef} className="hero-canvas" />
        <div className="hero-glow" />

        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Now in early access
          </div>

          <h1 className="hero-headline">
            Your Finances.
            <br />
            Every Bank.
            <br />
            <span className="accent">One Place.</span>
          </h1>

          <p className="hero-sub">
            Kairo is the AI-powered banking companion that connects all your
            Nigerian bank accounts, tracks your spending, and helps you make
            smarter money decisions — all in one place.
          </p>

          <a href="#waitlist" className="hero-cta">
            Join the Waitlist
            <ArrowRight className="arrow" size={18} strokeWidth={2} aria-hidden="true" />
          </a>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-num">20+</div>
              <div className="hero-stat-label">Nigerian Banks</div>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <div className="hero-stat-num">AI</div>
              <div className="hero-stat-label">Powered Insights</div>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <div className="hero-stat-num">1</div>
              <div className="hero-stat-label">App for Everything</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features">
        <div className="section">
          <div className="section-header fade-up">
            <div className="section-label">What Kairo does</div>
            <h2 className="section-title">
              Everything you need.
              <br />
              Nothing you don&apos;t.
            </h2>
            <p className="section-sub">
              One app to rule your entire financial life across every bank in
              Nigeria.
            </p>
          </div>

          <div className="features-grid">
            {features.map((f, i) => (
              <div
                key={i}
                className="feature-card fade-up"
                style={{ transitionDelay: f.delay }}
              >
                <div className="feature-icon-wrap">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <div className="hiw-wrapper" id="how-it-works">
        <div className="section">
          <div className="section-header fade-up">
            <div className="section-label">How it works</div>
            <h2 className="section-title">Up and running in minutes.</h2>
            <p className="section-sub">
              Three simple steps to total financial clarity.
            </p>
          </div>

          <div className="hiw-steps">
            {steps.map((step, i) => (
              <div
                key={i}
                className="hiw-step fade-up"
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                <div className="hiw-step-num">{step.icon}</div>
                <h3 className="hiw-step-title">{step.title}</h3>
                <p className="hiw-step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Waitlist CTA ── */}
      <section className="waitlist-section" id="waitlist">
        <div className="waitlist-inner fade-up">
          <div className="section-label" style={{ justifyContent: "center", marginBottom: "1.75rem" }}>
            Early access
          </div>
          <h2 className="waitlist-title">
            Be the first to take
            <br />
            <span>control of your money.</span>
          </h2>
          <div className="waitlist-form">
            <input
              type="email"
              className="waitlist-input"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
            />
            <button className="waitlist-btn" type="button">
              Join Waitlist
            </button>
          </div>
          <p className="waitlist-note">
            No spam. No commitments. Just early access.
          </p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="footer-logo">
          Kai<span>ro</span>
        </div>
        <p className="footer-tagline">Your financial life, simplified.</p>
        <p className="footer-copy">
          © {new Date().getFullYear()} Kairo. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
