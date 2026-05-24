import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────── */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Raleway:wght@400;600;700;800;900&family=Nunito:wght@300;400;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --g1: #145a23;
  --g2: #1e7d34;
  --g3: #2e9e48;
  --g4: #5cba6e;
  --accent: #7ed34a;
  --pale: #edf7ee;
  --pale2: #d4edda;
  --white: #ffffff;
  --dark: #0d1f12;
  --dark2: #1a2e1e;
  --gray: #f5f8f5;
  --gray2: #e8f0e9;
  --text: #2d4a32;
  --muted: #6b8a70;
  --font-h: 'Raleway', sans-serif;
  --font-b: 'Nunito', sans-serif;
  --r: 16px;
  --r2: 50px;
  --sh: 0 4px 24px rgba(30,125,52,.12);
  --sh2: 0 12px 48px rgba(30,125,52,.22);
  --tr: .35s cubic-bezier(.4,0,.2,1);
}

html { scroll-behavior: smooth; }
body { font-family: var(--font-b); color: var(--dark); background: var(--white); overflow-x: hidden; }
img  { max-width: 100%; display: block; }
button { cursor: pointer; font-family: var(--font-b); }

/* ── scrollbar ── */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--pale); }
::-webkit-scrollbar-thumb { background: var(--g3); border-radius: 3px; }

/* ── topbar ── */
.topbar {
  background: var(--g1);
  padding: 7px 40px;
  display: flex; align-items: center; justify-content: space-between;
  font-family: var(--font-h); font-size: .78rem; color: rgba(255,255,255,.85);
  letter-spacing: .04em;
}
.topbar-phones { display: flex; gap: 20px; align-items: center; }
.topbar-phones span { display: flex; align-items: center; gap: 5px; }
.topbar-certs { display: flex; gap: 20px; align-items: center; }
.topbar-certs span {
  background: rgba(255,255,255,.12); padding: 3px 10px; border-radius: 20px;
  font-size: .72rem; font-weight: 700; letter-spacing: .06em;
}
@media(max-width:640px){ .topbar { flex-direction: column; gap: 6px; padding: 8px 20px; } }

/* ── navbar ── */
.navbar {
  position: sticky; top: 0; z-index: 1000;
  background: var(--white);
  border-bottom: 2px solid var(--pale2);
  padding: 0 40px;
  display: flex; align-items: center; justify-content: space-between;
  height: 68px;
  transition: box-shadow var(--tr);
}
.navbar.scrolled { box-shadow: var(--sh2); }
.nav-brand { display: flex; align-items: center; gap: 10px; }
.nav-logo-icon {
  width: 42px; height: 42px; border-radius: 50%;
  background: linear-gradient(135deg, var(--g2), var(--g4));
  display: flex; align-items: center; justify-content: center;
  font-size: 1.3rem; box-shadow: 0 2px 12px rgba(30,125,52,.3);
}
.nav-brand-text h1 {
  font-family: var(--font-h); font-size: 1.25rem; font-weight: 900;
  color: var(--g1); line-height: 1;
}
.nav-brand-text p { font-size: .62rem; color: var(--g3); font-weight: 700; letter-spacing: .1em; text-transform: uppercase; }
.nav-links { display: flex; align-items: center; gap: 6px; }
.nav-link {
  font-family: var(--font-h); font-size: .85rem; font-weight: 600;
  color: var(--text); padding: 6px 14px; border-radius: 8px;
  background: none; border: none;
  transition: color var(--tr), background var(--tr);
  cursor: pointer;
}
.nav-link:hover, .nav-link.active { color: var(--g2); background: var(--pale); }
.btn-nav-order {
  background: var(--g2); color: var(--white);
  font-family: var(--font-h); font-size: .85rem; font-weight: 800;
  padding: 9px 22px; border-radius: var(--r2); border: none;
  transition: background var(--tr), transform var(--tr), box-shadow var(--tr);
  box-shadow: 0 4px 14px rgba(30,125,52,.35);
}
.btn-nav-order:hover { background: var(--g1); transform: translateY(-2px); box-shadow: var(--sh2); }
.hamburger { display: none; flex-direction: column; gap: 5px; background: none; border: none; padding: 6px; }
.hamburger span { display: block; width: 24px; height: 2px; background: var(--g1); border-radius: 2px; transition: var(--tr); }
@media(max-width:900px){
  .nav-links { display: none; position: absolute; top: 68px; left: 0; right: 0;
    background: var(--white); flex-direction: column; padding: 16px 20px 24px;
    border-bottom: 2px solid var(--pale2); box-shadow: var(--sh2); }
  .nav-links.open { display: flex; }
  .hamburger { display: flex; }
}
@media(max-width:640px){ .navbar { padding: 0 20px; } }

/* ── hero ── */
.hero {
  min-height: 88vh;
  background: linear-gradient(135deg, #e8f5e9 0%, #f1f8f2 40%, #c8e6c9 100%);
  position: relative; overflow: hidden;
  display: flex; align-items: center;
}
.hero-bg-circles { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.hero-circle {
  position: absolute; border-radius: 50%;
  background: radial-gradient(circle, rgba(94,186,110,.18) 0%, transparent 70%);
}
.hero-inner {
  max-width: 1200px; margin: 0 auto; padding: 60px 40px;
  display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center;
  position: relative; z-index: 1;
}
@media(max-width:768px){ .hero-inner { grid-template-columns: 1fr; padding: 48px 20px; } }
.hero-content {}
.hero-badge {
  display: inline-flex; align-items: center; gap: 7px;
  background: rgba(30,125,52,.1); border: 1px solid rgba(30,125,52,.2);
  color: var(--g2); padding: 5px 14px; border-radius: 20px;
  font-size: .78rem; font-weight: 700; font-family: var(--font-h);
  letter-spacing: .06em; text-transform: uppercase; margin-bottom: 18px;
}
.hero-title {
  font-family: var(--font-h); font-weight: 900;
  font-size: clamp(2.4rem, 5.5vw, 4rem); line-height: 1.05;
  color: var(--dark); margin-bottom: 12px;
}
.hero-title span { color: var(--g2); display: block; }
.hero-subtitle {
  font-family: var(--font-h); font-size: clamp(1rem, 2vw, 1.35rem);
  font-weight: 700; color: var(--g2); margin-bottom: 16px;
}
.hero-desc { font-size: 1rem; color: var(--muted); line-height: 1.75; margin-bottom: 32px; max-width: 460px; }
.hero-btns { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 40px; }
.btn-primary {
  background: var(--g2); color: var(--white);
  font-family: var(--font-h); font-size: .95rem; font-weight: 800;
  padding: 14px 32px; border-radius: var(--r2); border: none;
  box-shadow: 0 6px 20px rgba(30,125,52,.4);
  transition: background var(--tr), transform var(--tr), box-shadow var(--tr);
}
.btn-primary:hover { background: var(--g1); transform: translateY(-3px); box-shadow: var(--sh2); }
.btn-outline {
  background: transparent; color: var(--g2);
  font-family: var(--font-h); font-size: .95rem; font-weight: 700;
  padding: 13px 28px; border-radius: var(--r2);
  border: 2px solid var(--g2);
  transition: background var(--tr), color var(--tr);
}
.btn-outline:hover { background: var(--g2); color: var(--white); }
.hero-trust { display: flex; align-items: center; gap: 24px; flex-wrap: wrap; }
.trust-badge {
  display: flex; align-items: center; gap: 8px;
  background: var(--white); border-radius: 10px; padding: 9px 14px;
  box-shadow: var(--sh);
}
.trust-badge-icon { font-size: 1.5rem; }
.trust-badge-text h4 { font-family: var(--font-h); font-size: .75rem; font-weight: 800; color: var(--g1); }
.trust-badge-text p { font-size: .65rem; color: var(--muted); }
.hero-visual {
  position: relative; display: flex; align-items: center; justify-content: center;
}
.hero-product-emoji {
  font-size: clamp(8rem, 18vw, 14rem);
  filter: drop-shadow(0 20px 40px rgba(30,125,52,.25));
  animation: float 4s ease-in-out infinite;
  user-select: none;
}
@keyframes float {
  0%,100% { transform: translateY(0px) rotate(-2deg); }
  50%      { transform: translateY(-18px) rotate(2deg); }
}
.hero-stat-pill {
  position: absolute; background: var(--white); border-radius: 12px;
  padding: 10px 16px; box-shadow: var(--sh2); text-align: center;
}
.hero-stat-pill.p1 { top: 10%; right: -10px; }
.hero-stat-pill.p2 { bottom: 15%; left: -10px; }
.hero-stat-pill h3 { font-family: var(--font-h); font-size: 1.2rem; font-weight: 900; color: var(--g2); }
.hero-stat-pill p  { font-size: .7rem; color: var(--muted); font-weight: 600; }
@media(max-width:768px){ .hero-stat-pill { display: none; } }

/* ── section shell ── */
.sec { padding: 88px 40px; }
.sec-inner { max-width: 1200px; margin: 0 auto; }
@media(max-width:640px){ .sec { padding: 60px 20px; } }

.sec-head {
  text-align: center; margin-bottom: 52px;
}
.sec-head h2 {
  font-family: var(--font-h); font-size: clamp(1.7rem, 3.5vw, 2.5rem);
  font-weight: 900; color: var(--dark); margin-bottom: 12px;
}
.sec-head h2 em { font-style: normal; color: var(--g2); }
.sec-head p { font-size: 1rem; color: var(--muted); max-width: 560px; margin: 0 auto; line-height: 1.7; }
.divider {
  width: 60px; height: 5px; border-radius: 3px;
  background: linear-gradient(90deg, var(--g2), var(--accent));
  margin: 14px auto 0;
}

/* ── fade-in ── */
.fi { opacity:0; transform:translateY(28px); transition: opacity .65s ease, transform .65s ease; }
.fi.v { opacity:1; transform:none; }
.fi.d1 { transition-delay: .05s; }
.fi.d2 { transition-delay: .15s; }
.fi.d3 { transition-delay: .25s; }
.fi.d4 { transition-delay: .35s; }

/* ══════════════════════════════════════
   CERTIFICATIONS
══════════════════════════════════════ */
.cert-bg { background: var(--pale); }
.cert-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(220px,1fr)); gap: 24px; }
.cert-card {
  background: var(--white); border-radius: var(--r); padding: 36px 24px;
  text-align: center; box-shadow: var(--sh);
  border: 2px solid transparent;
  transition: border-color var(--tr), transform var(--tr), box-shadow var(--tr);
}
.cert-card:hover { border-color: var(--accent); transform: translateY(-6px); box-shadow: var(--sh2); }
.cert-icon {
  width: 76px; height: 76px; border-radius: 50%;
  background: linear-gradient(135deg, var(--pale), var(--pale2));
  display: flex; align-items: center; justify-content: center;
  font-size: 2.2rem; margin: 0 auto 18px;
  box-shadow: 0 4px 14px rgba(30,125,52,.15);
}
.cert-card h3 { font-family: var(--font-h); font-size: 1rem; font-weight: 800; color: var(--g1); margin-bottom: 8px; }
.cert-card p  { font-size: .88rem; color: var(--muted); line-height: 1.6; }

/* ══════════════════════════════════════
   PRODUCTS
══════════════════════════════════════ */
.prod-bg { background: var(--white); }
.prod-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(240px,1fr)); gap: 28px; }
.prod-card {
  border-radius: var(--r); overflow: hidden;
  box-shadow: var(--sh); display: flex; flex-direction: column;
  transition: transform var(--tr), box-shadow var(--tr);
}
.prod-card:hover { transform: translateY(-10px); box-shadow: var(--sh2); }
.prod-img {
  background: linear-gradient(160deg, #c8e6c9 0%, #a5d6a7 100%);
  padding: 40px 20px 24px; text-align: center; font-size: 5rem;
  position: relative; overflow: hidden;
}
.prod-img::after {
  content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
  height: 28px; background: var(--white);
  clip-path: ellipse(55% 100% at 50% 100%);
}
.prod-body { background: var(--white); padding: 20px 22px 26px; flex: 1; display: flex; flex-direction: column; }
.prod-body h3 { font-family: var(--font-h); font-size: 1.1rem; font-weight: 800; color: var(--g1); margin-bottom: 6px; }
.prod-body p  { font-size: .88rem; color: var(--muted); line-height: 1.6; flex: 1; margin-bottom: 18px; }
.btn-order {
  background: linear-gradient(135deg, var(--g2), var(--g3));
  color: var(--white); font-family: var(--font-h);
  font-size: .85rem; font-weight: 800; letter-spacing: .04em;
  padding: 11px 24px; border-radius: var(--r2); border: none;
  box-shadow: 0 4px 14px rgba(30,125,52,.3);
  transition: transform var(--tr), box-shadow var(--tr);
}
.btn-order:hover { transform: scale(1.05); box-shadow: 0 6px 20px rgba(30,125,52,.45); }

/* ══════════════════════════════════════
   ABOUT
══════════════════════════════════════ */
.about-bg { background: var(--gray); }
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
@media(max-width:768px){ .about-grid { grid-template-columns: 1fr; gap: 36px; } }
.about-img-box {
  border-radius: 20px;
  background: linear-gradient(145deg, #c8e6c9, #a5d6a7);
  aspect-ratio: 4/3;
  display: flex; align-items: center; justify-content: center;
  font-size: 8rem; box-shadow: var(--sh2);
  position: relative; overflow: hidden;
}
.about-img-box::before {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(circle at 30% 70%, rgba(255,255,255,.35), transparent 60%);
}
.about-content h2 {
  font-family: var(--font-h); font-size: clamp(1.5rem, 3vw, 2.2rem);
  font-weight: 900; color: var(--dark); margin-bottom: 14px;
}
.about-content h2 em { font-style: normal; color: var(--g2); }
.about-content > p { font-size: .98rem; color: var(--muted); line-height: 1.8; margin-bottom: 28px; }
.about-feats { display: flex; flex-direction: column; gap: 12px; }
.about-feat {
  display: flex; align-items: flex-start; gap: 14px;
  background: var(--white); border-radius: 12px; padding: 14px 18px;
  box-shadow: var(--sh); border-left: 4px solid var(--g3);
  transition: transform var(--tr);
}
.about-feat:hover { transform: translateX(6px); }
.about-feat-icon { font-size: 1.6rem; flex-shrink: 0; margin-top: 2px; }
.about-feat-txt h4 { font-family: var(--font-h); font-size: .9rem; font-weight: 800; color: var(--g1); }
.about-feat-txt p  { font-size: .83rem; color: var(--muted); }

/* ══════════════════════════════════════
   PROCESS
══════════════════════════════════════ */
.proc-bg { background: var(--dark); }
.proc-bg .sec-head h2 { color: var(--white); }
.proc-bg .sec-head p  { color: #8faf95; }
.proc-bg .divider     { background: linear-gradient(90deg, var(--accent), var(--g4)); }
.proc-steps {
  display: grid; grid-template-columns: repeat(7,1fr); gap: 0;
  align-items: start; position: relative;
}
.proc-steps::before {
  content: ''; position: absolute;
  top: 34px; left: calc(100%/14); right: calc(100%/14);
  height: 2px;
  background: linear-gradient(90deg, var(--g3), var(--accent), var(--g3));
  z-index: 0;
}
@media(max-width:900px){
  .proc-steps { grid-template-columns: repeat(4,1fr); gap: 20px; }
  .proc-steps::before { display: none; }
}
@media(max-width:520px){ .proc-steps { grid-template-columns: repeat(2,1fr); } }
.proc-step { text-align: center; position: relative; z-index: 1; padding: 0 4px; }
.proc-step-icon {
  width: 68px; height: 68px; border-radius: 50%;
  background: linear-gradient(135deg, var(--g2), var(--g4));
  display: flex; align-items: center; justify-content: center;
  font-size: 1.7rem; margin: 0 auto 14px;
  box-shadow: 0 0 0 5px rgba(94,186,110,.18), 0 4px 16px rgba(0,0,0,.4);
  transition: transform var(--tr), box-shadow var(--tr);
}
.proc-step:hover .proc-step-icon {
  transform: scale(1.15);
  box-shadow: 0 0 0 10px rgba(94,186,110,.25), 0 4px 24px rgba(0,0,0,.5);
}
.proc-step h4 { font-family: var(--font-h); font-size: .78rem; font-weight: 800; color: var(--accent); margin-bottom: 4px; letter-spacing: .04em; }
.proc-step p  { font-size: .72rem; color: #7a9e80; line-height: 1.45; }

/* ══════════════════════════════════════
   TESTIMONIALS
══════════════════════════════════════ */
.testi-bg { background: var(--pale); }
.testi-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(280px,1fr)); gap: 24px; }
.testi-card {
  background: var(--white); border-radius: var(--r); padding: 28px 24px;
  box-shadow: var(--sh); position: relative; overflow: hidden;
  transition: transform var(--tr), box-shadow var(--tr);
}
.testi-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px;
  background: linear-gradient(90deg, var(--g2), var(--accent));
}
.testi-card:hover { transform: translateY(-6px); box-shadow: var(--sh2); }
.testi-q { font-size: 3rem; color: var(--accent); line-height: .8; margin-bottom: 10px; font-family: Georgia, serif; }
.testi-card p { font-size: .93rem; color: var(--text); line-height: 1.75; margin-bottom: 20px; }
.testi-footer { display: flex; align-items: center; gap: 12px; }
.testi-av {
  width: 46px; height: 46px; border-radius: 50%; flex-shrink: 0;
  background: linear-gradient(135deg, var(--g2), var(--g4));
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-h); font-size: .95rem; font-weight: 800; color: var(--white);
}
.testi-meta h4 { font-family: var(--font-h); font-size: .88rem; font-weight: 800; color: var(--dark); }
.testi-meta span { font-size: .78rem; color: var(--muted); }
.stars { color: #f9a825; font-size: .88rem; }

/* ══════════════════════════════════════
   CONTACT
══════════════════════════════════════ */
.contact-bg { background: var(--white); }
.contact-grid { display: grid; grid-template-columns: 1fr 1.3fr; gap: 56px; align-items: start; }
@media(max-width:768px){ .contact-grid { grid-template-columns: 1fr; gap: 36px; } }
.contact-info h3 { font-family: var(--font-h); font-size: 1.4rem; font-weight: 800; color: var(--g1); margin-bottom: 28px; }
.c-detail { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 22px; }
.c-icon {
  width: 48px; height: 48px; border-radius: 50%; flex-shrink: 0;
  background: linear-gradient(135deg, var(--g2), var(--g4));
  display: flex; align-items: center; justify-content: center;
  font-size: 1.1rem; box-shadow: 0 4px 14px rgba(30,125,52,.3);
}
.c-txt h4 { font-family: var(--font-h); font-size: .88rem; font-weight: 800; color: var(--g1); margin-bottom: 2px; }
.c-txt p  { font-size: .88rem; color: var(--muted); line-height: 1.6; }
.c-form { display: flex; flex-direction: column; gap: 14px; }
.c-input {
  padding: 14px 16px; border: 2px solid var(--gray2);
  border-radius: 12px; font-family: var(--font-b); font-size: .95rem;
  color: var(--dark); background: var(--gray);
  outline: none; resize: none;
  transition: border-color var(--tr), background var(--tr);
}
.c-input:focus { border-color: var(--g3); background: var(--white); }
.c-input::placeholder { color: #bbc; }
.btn-send {
  background: linear-gradient(135deg, var(--g2), var(--g3));
  color: var(--white); font-family: var(--font-h); font-size: 1rem; font-weight: 800;
  padding: 15px; border-radius: var(--r2); border: none;
  box-shadow: 0 6px 20px rgba(30,125,52,.4); letter-spacing: .05em;
  transition: transform var(--tr), box-shadow var(--tr);
}
.btn-send:hover { transform: translateY(-3px); box-shadow: var(--sh2); }

/* ── toast ── */
.toast {
  position: fixed; bottom: 28px; right: 28px; z-index: 9999;
  background: var(--g1); color: var(--white);
  font-family: var(--font-h); font-size: .9rem; font-weight: 800;
  padding: 14px 26px; border-radius: var(--r2); box-shadow: var(--sh2);
  animation: popUp .4s cubic-bezier(.34,1.56,.64,1) forwards;
}
@keyframes popUp { from { opacity:0; transform: translateY(16px) scale(.9); } to { opacity:1; transform: none; } }

/* ══════════════════════════════════════
   FOOTER
══════════════════════════════════════ */
.footer { background: var(--dark2); color: #a0b8a4; padding: 64px 40px 28px; }
.footer-inner { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1.8fr 1fr 1fr 1.4fr; gap: 40px; }
@media(max-width:900px){ .footer-inner { grid-template-columns: 1fr 1fr; } }
@media(max-width:520px){ .footer-inner { grid-template-columns: 1fr; } }
.f-brand h2 { font-family: var(--font-h); font-size: 1.3rem; font-weight: 900; color: var(--white); margin-bottom: 4px; }
.f-brand .tag { font-size: .72rem; color: var(--accent); letter-spacing: .12em; text-transform: uppercase; font-weight: 700; margin-bottom: 14px; }
.f-brand p { font-size: .88rem; line-height: 1.75; }
.f-socials { display: flex; gap: 10px; margin-top: 20px; }
.f-social {
  width: 38px; height: 38px; border-radius: 50%;
  background: rgba(255,255,255,.07); display: flex; align-items: center;
  justify-content: center; font-size: 1rem; cursor: pointer;
  transition: background var(--tr), transform var(--tr);
}
.f-social:hover { background: var(--g2); transform: scale(1.1); }
.f-col h4 {
  font-family: var(--font-h); font-size: .88rem; font-weight: 800;
  color: var(--white); text-transform: uppercase; letter-spacing: .08em;
  margin-bottom: 16px;
}
.f-col ul { list-style: none; display: flex; flex-direction: column; gap: 9px; }
.f-col li { font-size: .87rem; cursor: pointer; transition: color var(--tr); }
.f-col li:hover { color: var(--accent); }
.f-contact-row { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 12px; }
.f-contact-row span { font-size: 1rem; margin-top: 1px; }
.f-contact-row p { font-size: .86rem; line-height: 1.55; }
.f-bottom {
  max-width: 1200px; margin: 36px auto 0;
  border-top: 1px solid rgba(255,255,255,.08);
  padding-top: 20px; display: flex; align-items: center;
  justify-content: space-between; flex-wrap: wrap; gap: 10px;
}
.f-bottom p { font-size: .8rem; color: #5a7060; }
.f-bottom .heart { color: #e74c3c; }
`;

/* ─────────────────────────────────────────
   FADE-IN HOOK
───────────────────────────────────────── */
function useFade(delay = "") {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("v"); obs.unobserve(el); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, className: `fi${delay ? ` d${delay}` : ""}` };
}

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const NAV_LINKS = ["Home", "About Us", "Products", "Our Process", "Quality", "Contact Us"];

const CERTS = [
  { icon: "🏅", title: "ISI Certified",   desc: "Bureau of Indian Standards certified for quality and safety." },
  { icon: "🔬", title: "FSSAI Approved",  desc: "Licensed and approved by Food Safety & Standards Authority." },
  { icon: "⚗️",  title: "Quality Tested",  desc: "Every batch rigorously tested for purity and freshness." },
  { icon: "🛡️", title: "Hygienic & Safe", desc: "Fully automated technology ensuring zero contamination." },
];

const PRODUCTS = [
  { e: "🫙", name: "20L Jar",           desc: "Ideal for families and offices. Refillable and eco-friendly." },
  { e: "🍶", name: "1L Bottle",         desc: "Perfect for daily use at home, school, or travel." },
  { e: "🧴", name: "500ml Bottle",      desc: "Compact and easy to carry anywhere you go." },
  { e: "🏭", name: "Commercial Supply", desc: "Bulk supply solutions tailored for businesses & institutions." },
];

const FEATURES = [
  { icon: "⚡", title: "Advanced Technology",    desc: "Modern RO, UV & multi-stage filtration." },
  { icon: "🧹", title: "Hygienic Process",        desc: "Fully automated, hygiene-maintained plant." },
  { icon: "🚚", title: "Timely Delivery",         desc: "On-time delivery to homes and businesses." },
  { icon: "😊", title: "Customer Satisfaction",  desc: "Trusted by hundreds of happy customers." },
];

const STEPS = [
  { icon: "💧", title: "Raw Water",       desc: "Carefully sourced raw water" },
  { icon: "🔩", title: "Filtration",      desc: "Removes dirt & particles" },
  { icon: "🌀", title: "RO Purification", desc: "Removes dissolved impurities" },
  { icon: "☀️", title: "UV Treatment",    desc: "Kills bacteria & microorganisms" },
  { icon: "🧪", title: "Quality Testing", desc: "Strict purity testing" },
  { icon: "📦", title: "Packaging",       desc: "Hygienic safe packaging" },
  { icon: "🚛", title: "Delivery",        desc: "On-time to your door" },
];

const TESTIMONIALS = [
  { name: "Ramesh Agarwal", role: "Home Customer",      init: "RA", text: "Very good quality water. Timely delivery and very hygienic packaging. Highly recommended to everyone!" },
  { name: "Pooja Sharma",   role: "Office Manager",     init: "PS", text: "We have been using Beaverly water for our office. Excellent quality and very professional service." },
  { name: "Sanjay Mehta",   role: "Satisfied Customer", init: "SM", text: "Pure and safe water for my family. The taste is very fresh and natural. Really great service!" },
];

/* ─────────────────────────────────────────
   COMPONENTS
───────────────────────────────────────── */

function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-phones">
        <span>📞 8777476930</span>
        <span>📞 9874014229</span>
      </div>
      <div className="topbar-certs">
        <span>ISI Certified</span>
        <span>FSSAI Approved</span>
      </div>
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
      <div className="nav-brand">
        <div className="nav-logo-icon">💧</div>
        <div className="nav-brand-text">
          <h1>BEAVERLY</h1>
          <p>Packaged Drinking Water</p>
        </div>
      </div>
      <div className={`nav-links${open ? " open" : ""}`}>
        {NAV_LINKS.map(l => (
          <button key={l} className="nav-link" onClick={() => setOpen(false)}>{l}</button>
        ))}
        <button className="btn-nav-order" onClick={() => setOpen(false)}>Order Now</button>
      </div>
      <button className="hamburger" onClick={() => setOpen(o => !o)} aria-label="menu">
        <span /><span /><span />
      </button>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg-circles">
        <div className="hero-circle" style={{ width:500, height:500, top:-100, right:-100 }} />
        <div className="hero-circle" style={{ width:300, height:300, bottom:-60, left:-60 }} />
      </div>
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-badge">💧 100% Pure &amp; Safe</div>
          <h1 className="hero-title">
            PURE WATER.
            <span>PURE LIFE.</span>
          </h1>
          <p className="hero-subtitle">Beaverly Packaged Drinking Water</p>
          <p className="hero-desc">
            ISI certified safe drinking water with purity you can trust. Advanced RO &amp; UV
            purification technology delivers clean, healthy, refreshing water to your doorstep.
          </p>
          <div className="hero-btns">
            <button className="btn-primary">Order Water</button>
            <button className="btn-outline">Contact Us</button>
          </div>
          <div className="hero-trust">
            {[
              { icon: "🏅", h: "ISI Certified",  p: "CML-6300100051" },
              { icon: "🔬", h: "FSSAI Approved", p: "2272399000167"  },
              { icon: "✅", h: "Quality Tested", p: "Every Batch"    },
            ].map(t => (
              <div className="trust-badge" key={t.h}>
                <div className="trust-badge-icon">{t.icon}</div>
                <div className="trust-badge-text"><h4>{t.h}</h4><p>{t.p}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-product-emoji">🫙</div>
          <div className="hero-stat-pill p1"><h3>100%</h3><p>Pure Water</p></div>
          <div className="hero-stat-pill p2"><h3>500+</h3><p>Happy Families</p></div>
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  const fa = [useFade("1"), useFade("2"), useFade("3"), useFade("4")];
  return (
    <section className="sec cert-bg">
      <div className="sec-inner">
        <div className="sec-head">
          <h2>Our <em>Certifications</em> &amp; Assurance</h2>
          <div className="divider" />
          <p style={{marginTop:14}}>Every drop is backed by rigorous certification and quality standards.</p>
        </div>
        <div className="cert-grid">
          {CERTS.map((c, i) => (
            <div {...fa[i]} key={c.title}>
              <div className="cert-card">
                <div className="cert-icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products() {
  const fa = [useFade("1"), useFade("2"), useFade("3"), useFade("4")];
  return (
    <section className="sec prod-bg">
      <div className="sec-inner">
        <div className="sec-head">
          <h2>Our <em>Products</em></h2>
          <div className="divider" />
          <p style={{marginTop:14}}>From home use to commercial supply — we have the right solution for you.</p>
        </div>
        <div className="prod-grid">
          {PRODUCTS.map((p, i) => (
            <div {...fa[i]} key={p.name}>
              <div className="prod-card">
                <div className="prod-img">{p.e}</div>
                <div className="prod-body">
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <button className="btn-order">Order Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const left  = useFade();
  const right = useFade("2");
  return (
    <section className="sec about-bg">
      <div className="sec-inner">
        <div className="about-grid">
          <div {...left}><div className="about-img-box">🏭</div></div>
          <div {...right} className={`${right.className} about-content`}>
            <h2>About <em>Beaverly</em> Water Plant</h2>
            <p>
              Beaverly Water Plant is committed to providing 100% pure and safe drinking water.
              Our advanced purification technology ensures that every drop you drink is clean,
              healthy, and refreshing — delivered straight to your door.
            </p>
            <div className="about-feats">
              {FEATURES.map(f => (
                <div className="about-feat" key={f.title}>
                  <div className="about-feat-icon">{f.icon}</div>
                  <div className="about-feat-txt"><h4>{f.title}</h4><p>{f.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const fa = useFade();
  return (
    <section className="sec proc-bg">
      <div className="sec-inner">
        <div className="sec-head">
          <h2>Our Water <em>Purification Process</em></h2>
          <div className="divider" />
          <p style={{marginTop:14,color:"#8faf95"}}>7-stage purification ensuring every drop is perfectly clean.</p>
        </div>
        <div {...fa} className={`${fa.className} proc-steps`}>
          {STEPS.map(s => (
            <div className="proc-step" key={s.title}>
              <div className="proc-step-icon">{s.icon}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const fa = [useFade("1"), useFade("2"), useFade("3")];
  return (
    <section className="sec testi-bg">
      <div className="sec-inner">
        <div className="sec-head">
          <h2>What Our <em>Customers</em> Say</h2>
          <div className="divider" />
          <p style={{marginTop:14}}>Hundreds of happy families and businesses trust Beaverly every day.</p>
        </div>
        <div className="testi-grid">
          {TESTIMONIALS.map((t, i) => (
            <div {...fa[i]} key={t.name}>
              <div className="testi-card">
                <div className="testi-q">"</div>
                <p>{t.text}</p>
                <div className="testi-footer">
                  <div className="testi-av">{t.init}</div>
                  <div className="testi-meta">
                    <h4>{t.name}</h4>
                    <span>{t.role}</span>
                    <div className="stars">★★★★★</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const fa = useFade();
  const [form, setForm] = useState({ name:"", phone:"", email:"", message:"" });
  const [toast, setToast] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const submit = () => {
    if (!form.name || !form.phone) return;
    setToast(true);
    setForm({ name:"", phone:"", email:"", message:"" });
    setTimeout(() => setToast(false), 3000);
  };

  return (
    <section className="sec contact-bg">
      <div className="sec-inner">
        <div className="sec-head">
          <h2><em>Contact</em> Us</h2>
          <div className="divider" />
          <p style={{marginTop:14}}>Reach out for orders, enquiries, or commercial supply needs.</p>
        </div>
        <div {...fa} className={`${fa.className} contact-grid`}>
          <div className="contact-info">
            <h3>Get in Touch</h3>
            {[
              { icon:"📞", label:"Phone",   text:"8777476930 | 9874014229" },
              { icon:"✉️", label:"Email",   text:"beaverlywaterplant@gmail.com" },
              { icon:"📍", label:"Address", text:"Chinsurah, Hooghly, West Bengal – 712101" },
            ].map(d => (
              <div className="c-detail" key={d.label}>
                <div className="c-icon">{d.icon}</div>
                <div className="c-txt"><h4>{d.label}</h4><p>{d.text}</p></div>
              </div>
            ))}
          </div>
          <div className="c-form">
            <input  className="c-input" placeholder="Your Name"    value={form.name}    onChange={set("name")} />
            <input  className="c-input" placeholder="Phone Number" value={form.phone}   onChange={set("phone")} />
            <input  className="c-input" placeholder="Email Address" value={form.email}  onChange={set("email")} />
            <textarea className="c-input" rows={4} placeholder="Your Message" value={form.message} onChange={set("message")} />
            <button className="btn-send" onClick={submit}>Send Message →</button>
          </div>
        </div>
      </div>
      {toast && <div className="toast">✅ Message sent! We'll reach out soon.</div>}
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="f-brand">
          <h2>💧 BEAVERLY</h2>
          <p className="tag">Packaged Drinking Water</p>
          <p>Beaverly Water Plant is dedicated to providing pure, safe and healthy drinking water to every home and business across Hooghly.</p>
          <div className="f-socials">
            {["📘","📸","💬"].map((s,i) => <div className="f-social" key={i}>{s}</div>)}
          </div>
        </div>
        <div className="f-col">
          <h4>Quick Links</h4>
          <ul>{["Home","About Us","Products","Our Process","Quality","Contact Us"].map(l=><li key={l}>{l}</li>)}</ul>
        </div>
        <div className="f-col">
          <h4>Products</h4>
          <ul>{["20L Jar","1L Bottle","500ml Bottle","Commercial Supply"].map(l=><li key={l}>{l}</li>)}</ul>
        </div>
        <div className="f-col">
          <h4>Contact Info</h4>
          {[
            { icon:"📞", text:"8777476930\n9874014229" },
            { icon:"✉️", text:"beaverlywaterplant@gmail.com" },
            { icon:"📍", text:"Chinsurah, Hooghly,\nWest Bengal – 712101" },
          ].map((d,i)=>(
            <div className="f-contact-row" key={i}>
              <span>{d.icon}</span>
              <p style={{whiteSpace:"pre-line"}}>{d.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="f-bottom">
        <p>© 2025 Beaverly Water Plant. All Rights Reserved.</p>
        <p>Designed with <span className="heart">♥</span> for healthy life</p>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────
   ROOT
───────────────────────────────────────── */
export default function BeaverlyWebsite() {
  return (
    <>
      <style>{css}</style>
      <TopBar />
      <Navbar />
      <Hero />
      <Certifications />
      <Products />
      <About />
      <Process />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
