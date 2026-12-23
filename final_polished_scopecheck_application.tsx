import React, { useState, useMemo, useEffect } from 'react';

// ============================================================================
// EDITORIAL TYPOGRAPHY, MOTION & DESIGN SYSTEM STYLES
// ============================================================================
const SCOPECHECK_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500..800;1,9..144,400..700&family=JetBrains+Mono:ital,wght@0,400..600;1,400..500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  :root {
    --font-display: 'Fraunces', Georgia, serif;
    --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
  }

  @keyframes auroraFloatA {
    0%, 100% { transform: translate(0%, 0%) scale(1); }
    33% { transform: translate(8%, -10%) scale(1.12); }
    66% { transform: translate(-6%, 8%) scale(0.94); }
  }
  @keyframes auroraFloatB {
    0%, 100% { transform: translate(0%, 0%) scale(1.05); }
    40% { transform: translate(-10%, 7%) scale(0.92); }
    75% { transform: translate(7%, -6%) scale(1.1); }
  }
  @keyframes gradientShimmer {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes marqueeScroll {
    0% { transform: translateX(0%); }
    100% { transform: translateX(-50%); }
  }
  @keyframes scanBeam {
    0% { top: -8%; opacity: 0; }
    15% { opacity: 0.9; }
    85% { opacity: 0.9; }
    100% { top: 104%; opacity: 0; }
  }
  @keyframes kineticEnter {
    0% { opacity: 0; transform: translateY(14px) scale(0.985); filter: blur(5px); }
    100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
  }
  @keyframes floatCard {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-6px); }
  }
  @keyframes caretBlink {
    0%, 49% { opacity: 1; }
    50%, 100% { opacity: 0.15; }
  }

  .font-editorial { font-family: var(--font-display); font-variation-settings: "SOFT" 55, "WONK" 1; }
  .font-ui { font-family: var(--font-sans); }
  .font-evidence { font-family: var(--font-mono); font-variant-ligatures: contextual; }

  .animate-aurora-a { animation: auroraFloatA 16s ease-in-out infinite; }
  .animate-aurora-b { animation: auroraFloatB 20s ease-in-out infinite; }
  .animate-shimmer {
    background-size: 220% 220%;
    animation: gradientShimmer 6s ease infinite;
  }
  .animate-marquee {
    display: flex;
    width: max-content;
    animation: marqueeScroll 28s linear infinite;
  }
  .animate-marquee:hover { animation-play-state: paused; }
  .animate-scan-beam { animation: scanBeam 3.6s ease-in-out infinite; }
  .animate-kinetic { animation: kineticEnter 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
  .animate-float-card { animation: floatCard 6s ease-in-out infinite; }
  .animate-caret { animation: caretBlink 1.1s steps(1, end) infinite; }

  ::-webkit-scrollbar { width: 8px; height: 8px; }
  ::-webkit-scrollbar-track { background: #060913; }
  ::-webkit-scrollbar-thumb { background: rgba(148, 163, 184, 0.25); border-radius: 9999px; }
  ::-webkit-scrollbar-thumb:hover { background: rgba(99, 102, 241, 0.55); }
`;

function AuroraBackground({ children }) {
  const grainSvg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 140 140"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/></filter><rect width="140" height="140" filter="url(#n)" opacity="0.28"/></svg>`
  );

  return (
    <div className="font-ui relative min-h-screen bg-[#060913] text-slate-100 overflow-x-hidden selection:bg-indigo-500/40 selection:text-white">
      <style>{SCOPECHECK_STYLES}</style>
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.2]"
        style={{
          backgroundImage: 'radial-gradient(rgba(148,163,184,0.35) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.14] mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml,${grainSvg}")` }}
      />
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="animate-aurora-a absolute -top-32 -left-24 w-[42rem] h-[42rem] rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="animate-aurora-b absolute top-1/4 -right-32 w-[38rem] h-[38rem] rounded-full bg-cyan-500/15 blur-[120px]" />
        <div className="animate-aurora-a absolute -bottom-40 left-1/3 w-[36rem] h-[36rem] rounded-full bg-purple-600/18 blur-[130px]" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

const Icons = {
  ShieldCheck: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  CheckCircle: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  AlertTriangle: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  ),
  Split: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 3h5v5" />
      <path d="M8 3H3v5" />
      <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" />
      <path d="m15 9 6-6" />
    </svg>
  ),
  XCircle: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="m15 9-6 6" />
      <path d="m9 9 6 6" />
    </svg>
  ),
  HelpCircle: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  ),
  ArrowRight: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  ),
  ArrowLeft: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
  ),
  Sparkles: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
    </svg>
  ),
  Plus: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  ),
  Check: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
  Trash: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </svg>
  ),
  FileText: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
      <path d="M10 9H8" />
    </svg>
  ),
  Send: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  ),
  Download: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  ),
  X: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  ),
  Copy: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  ),
  ExternalLink: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" x2="21" y1="14" y2="3" />
    </svg>
  ),
  Share2: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
    </svg>
  ),
  ListChecks: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 17 2 2 4-4" />
      <path d="m3 7 2 2 4-4" />
      <path d="M13 6h8" />
      <path d="M13 12h8" />
      <path d="M13 18h8" />
    </svg>
  ),
  MessageSquare: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  LogIn: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <polyline points="10 17 15 12 10 7" />
      <line x1="15" x2="3" y1="12" y2="12" />
    </svg>
  ),
  LogOut: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" x2="9" y1="12" y2="12" />
    </svg>
  ),
  Upload: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" x2="12" y1="3" y2="15" />
    </svg>
  ),
  BarChart: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" x2="12" y1="20" y2="10" />
      <line x1="18" x2="18" y1="20" y2="4" />
      <line x1="6" x2="6" y1="20" y2="16" />
    </svg>
  ),
  Lock: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
};

const DEFAULT_CHECKLIST = [
  'Exact list of pages or screens needed',
  'Visual design references or brand guidelines',
  'Who supplies text copy, logo, and photos',
  'Target launch date or concrete milestone',
  'Budget range or payment ceiling',
  'Domain, hosting, and deployment ownership',
  'Destination email or workflow for forms',
  'Mobile responsiveness, SEO, or post-launch support',
];

const SWEET_CRUMB_TEXT =
  'Small bakery called Sweet Crumb. Modern, simple website, contact form, 3 pages. ASAP, tight budget. Photos later.';

const VAGUE_PHRASES = [
  'ASAP',
  'tight budget',
  'make it pop',
  'photos later',
  'simple & modern',
  'quick tweak',
  'should be easy',
  'something clean',
  'flexible timeline',
  'like Apple',
];

const STATE_META = {
  confirmed: {
    label: 'Confirmed',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    highlight: 'bg-emerald-500/25 text-emerald-100 border-b-2 border-emerald-400',
    Icon: Icons.CheckCircle,
    description: 'Explicitly stated by the client and verified word-for-word against the original message.',
  },
  ambiguous: {
    label: 'Ambiguous',
    badge: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
    highlight: 'bg-amber-500/25 text-amber-100 border-b-2 border-amber-400',
    Icon: Icons.AlertTriangle,
    description: 'Uses vague terms ("modern", "simple", "tight budget", "ASAP") that need concrete boundaries.',
  },
  conflicting: {
    label: 'Conflicting',
    badge: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
    highlight: 'bg-rose-500/25 text-rose-100 border-b-2 border-rose-400',
    Icon: Icons.Split,
    description: 'Two statements pull against each other. Both Side A and Side B quotes stay visible.',
  },
  missing: {
    label: 'Missing',
    badge: 'bg-slate-500/20 text-slate-300 border-slate-400/30',
    highlight: 'bg-slate-500/30 text-slate-100 border-b-2 border-slate-400',
    Icon: Icons.XCircle,
    description: 'Expected by your freelancer checklist, but not mentioned anywhere in the client request.',
  },
  needs_confirmation: {
    label: 'Needs Confirmation',
    badge: 'bg-purple-500/15 text-purple-300 border-purple-400/30',
    highlight: 'bg-purple-500/25 text-purple-100 border-b-2 border-purple-400',
    Icon: Icons.HelpCircle,
    description: 'Requires explicit sign-off or contains an unverified quote downgraded from Confirmed.',
  },
};

const PRIORITY_META = {
  high: { label: 'High', cls: 'bg-rose-500/15 text-rose-300 border-rose-400/30' },
  medium: { label: 'Medium', cls: 'bg-amber-500/15 text-amber-300 border-amber-400/30' },
  low: { label: 'Low', cls: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30' },
};

const VAGUE_TERMS = ['soon', 'later', 'tbd', 'flexible', 'not sure', 'maybe', 'asap', 'whatever', 'depends', 'idk', 'eventually'];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================
function normalizeForSearch(str) {
  return (str || '')
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, ' ');
}

function verifyQuote(sourceText, quote) {
  if (!sourceText || !quote || !quote.trim()) {
    return { verified: false, start: null, end: null };
  }
  const exactIdx = sourceText.indexOf(quote);
  if (exactIdx !== -1) {
    return { verified: true, start: exactIdx, end: exactIdx + quote.length };
  }
  const lowerSrc = sourceText.toLowerCase();
  const lowerQ = quote.trim().toLowerCase();
  const ciIdx = lowerSrc.indexOf(lowerQ);
  if (ciIdx !== -1) {
    return { verified: true, start: ciIdx, end: ciIdx + lowerQ.length };
  }
  const normSrc = normalizeForSearch(sourceText);
  const normQ = normalizeForSearch(quote.trim());
  const normIdx = normSrc.indexOf(normQ);
  if (normIdx !== -1) {
    return { verified: true, start: normIdx, end: Math.min(sourceText.length, normIdx + normQ.length) };
  }
  return { verified: false, start: null, end: null };
}

function verifyRequirementQuotes(sourceText, req) {
  const main = req.source_quote ? verifyQuote(sourceText, req.source_quote) : { verified: false, start: null, end: null };
  const sideA = req.conflict_side_a_quote ? verifyQuote(sourceText, req.conflict_side_a_quote) : { verified: false, start: null, end: null };
  const sideB = req.conflict_side_b_quote ? verifyQuote(sourceText, req.conflict_side_b_quote) : { verified: false, start: null, end: null };

  let state = req.state;
  let verification_note = req.verification_note || null;
  if (state === 'confirmed' && req.source_quote && !main.verified && !req.resolved_note) {
    state = 'needs_confirmation';
    verification_note = 'Quote could not be verified verbatim — downgraded from Confirmed.';
  }

  return {
    ...req,
    state,
    quote_verified: main.verified,
    quote_start: main.start,
    quote_end: main.end,
    conflict_side_a_verified: sideA.verified,
    conflict_side_a_start: sideA.start,
    conflict_side_a_end: sideA.end,
    conflict_side_b_verified: sideB.verified,
    conflict_side_b_start: sideB.start,
    conflict_side_b_end: sideB.end,
    verification_note,
  };
}

function computeClarityScore(requirements) {
  if (!requirements.length) return 0;
  const weights = {
    confirmed: 1.0,
    needs_confirmation: 0.45,
    ambiguous: 0.3,
    missing: 0.1,
    conflicting: 0.05,
  };
  const total = requirements.reduce((sum, r) => sum + (weights[r.state] ?? 0.2), 0);
  return Math.round((total / requirements.length) * 1000) / 10;
}

function isVagueAnswer(answer) {
  const cleaned = (answer || '').trim().toLowerCase();
  if (!cleaned) return true;
  const hasConcreteDetail = /\d{1,2}\s*(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|\/|-|\$|\₹|€|£)|[$₹€£]\s*\d+|\b20\d{2}\b|@\w+\.\w+/i.test(cleaned);
  if (hasConcreteDetail) return false;
  if (cleaned.split(/\s+/).length <= 3 && VAGUE_TERMS.some((term) => cleaned.includes(term))) {
    return true;
  }
  return VAGUE_TERMS.some((term) => new RegExp(`\\b${term}\\b`, 'i').test(cleaned)) && cleaned.length < 30;
}

function buildBriefSections(project) {
  const reqs = project.requirements;
  const qs = project.questions;
  const byState = (s) => reqs.filter((r) => r.state === s);
  const formatLine = (r) => {
    const q = r.source_quote ? ` (Quote: "${r.source_quote}")` : '';
    const ans = r.client_answer ? ` [Client confirmed: ${r.client_answer}]` : r.resolved_note ? ` [${r.resolved_note}]` : '';
    if (r.state === 'confirmed') return `- ${r.title}: ${r.summary}${ans}${q}`;
    if (r.state === 'conflicting') return `- ${r.title}: To be confirmed — Conflict between "${r.conflict_side_a_quote}" and "${r.conflict_side_b_quote}".`;
    return `- ${r.title}: To be confirmed — ${r.summary}`;
  };

  const catFilter = (cats) => reqs.filter((r) => cats.includes(r.category));
  const sectionBody = (list) => (list.length ? list.map(formatLine).join('\n') : 'To be confirmed');

  const conflicts = byState('conflicting');
  const openQs = qs.filter((q) => q.status !== 'answered');

  return [
    {
      heading: 'Overview',
      body: `Project: ${project.title}\n${sectionBody(catFilter(['scope']))}`,
      has_unconfirmed: catFilter(['scope']).some((r) => r.state !== 'confirmed'),
    },
    {
      heading: 'Confirmed In Scope',
      body: byState('confirmed').length
        ? byState('confirmed').map((r) => `- ${r.title}: ${r.summary}`).join('\n')
        : 'To be confirmed',
      has_unconfirmed: byState('confirmed').length === 0,
    },
    {
      heading: 'Pages & Features',
      body: sectionBody(catFilter(['pages', 'features'])),
      has_unconfirmed: catFilter(['pages', 'features']).some((r) => r.state !== 'confirmed'),
    },
    {
      heading: 'Design Direction',
      body: sectionBody(catFilter(['design'])),
      has_unconfirmed: catFilter(['design']).some((r) => r.state !== 'confirmed'),
    },
    {
      heading: 'Content & Assets',
      body: sectionBody(catFilter(['content'])),
      has_unconfirmed: catFilter(['content']).some((r) => r.state !== 'confirmed'),
    },
    {
      heading: 'Timeline',
      body: sectionBody(catFilter(['timeline'])),
      has_unconfirmed: catFilter(['timeline']).some((r) => r.state !== 'confirmed'),
    },
    {
      heading: 'Budget',
      body: sectionBody(catFilter(['budget'])),
      has_unconfirmed: catFilter(['budget']).some((r) => r.state !== 'confirmed'),
    },
    {
      heading: 'Technical, Hosting & Support',
      body: sectionBody(catFilter(['technical', 'other'])),
      has_unconfirmed: catFilter(['technical', 'other']).some((r) => r.state !== 'confirmed'),
    },
    {
      heading: 'Conflicts to Resolve',
      body: conflicts.length
        ? conflicts.map((r) => `- ${r.title}: Side A "${r.conflict_side_a_quote}" vs. Side B "${r.conflict_side_b_quote}" (To be confirmed)`).join('\n')
        : 'No conflicts currently detected.',
      has_unconfirmed: conflicts.length > 0,
    },
    {
      heading: 'Open Questions',
      body: openQs.length
        ? openQs.map((q) => `- [${q.priority.toUpperCase()}] ${q.text} (To be confirmed)`).join('\n')
        : 'All questions answered.',
      has_unconfirmed: openQs.length > 0,
    },
  ];
}

// ============================================================================
// SEED DATA
// ============================================================================
function createSweetCrumbProject() {
  const rawReqs = [
    { id: 'sc-r1', category: 'scope', title: 'Business identity', summary: 'Website is for a small bakery named Sweet Crumb.', state: 'confirmed', source_quote: 'Small bakery called Sweet Crumb.', checklist_item: null },
    { id: 'sc-r2', category: 'features', title: 'Contact form', summary: 'Include a contact form so visitors can send inquiries.', state: 'confirmed', source_quote: 'contact form', checklist_item: null },
    { id: 'sc-r3', category: 'pages', title: 'Page count set to 3', summary: 'Total site size is stated as 3 pages, though individual page names are still missing.', state: 'confirmed', source_quote: '3 pages', checklist_item: 'Exact list of pages or screens needed' },
    { id: 'sc-r4', category: 'design', title: 'Visual style described as modern and simple', summary: "Client asks for a 'modern, simple' look without example sites, colors, or brand assets.", state: 'ambiguous', source_quote: 'Modern, simple website', checklist_item: 'Visual design references or brand guidelines' },
    { id: 'sc-r5', category: 'budget', title: 'Budget range not specified', summary: "Client mentions a 'tight budget' with no concrete currency range or ceiling.", state: 'ambiguous', source_quote: 'tight budget', checklist_item: 'Budget range or payment ceiling' },
    { id: 'sc-r6', category: 'timeline', title: 'Launch timing vs. photo readiness', summary: "Client asks to launch 'ASAP' while also stating 'Photos later.' Neither side is resolved automatically.", state: 'conflicting', source_quote: 'ASAP', conflict_side_a_quote: 'ASAP', conflict_side_b_quote: 'Photos later.', checklist_item: 'Target launch date or concrete milestone' },
    { id: 'sc-r7', category: 'content', title: 'Bakery photography delayed', summary: 'Photos will arrive later. Need to confirm whether launch waits for final photos or ships with temporary images.', state: 'needs_confirmation', source_quote: 'Photos later.', checklist_item: 'Who supplies text copy, logo, and photos' },
    { id: 'sc-r8', category: 'pages', title: 'Exact names of the 3 pages', summary: 'Message says 3 pages, but does not name them (for example: Home, Menu, Contact).', state: 'missing', source_quote: null, checklist_item: 'Exact list of pages or screens needed' },
    { id: 'sc-r9', category: 'features', title: 'Contact form destination & fields', summary: 'No email address or list of fields (name, phone, order inquiry, event date) was given for the contact form.', state: 'missing', source_quote: null, checklist_item: 'Destination email or workflow for forms' },
    { id: 'sc-r10', category: 'technical', title: 'Domain, hosting, and deployment ownership', summary: 'No mention of whether Sweet Crumb already owns a domain or who will pay for hosting.', state: 'missing', source_quote: null, checklist_item: 'Domain, hosting, and deployment ownership' },
    { id: 'sc-r11', category: 'other', title: 'Mobile layout, SEO, and post-launch edits', summary: 'Not specified whether Sweet Crumb wants ongoing menu updates, basic local SEO, or a handoff guide.', state: 'missing', source_quote: null, checklist_item: 'Mobile responsiveness, SEO, or post-launch support' },
  ];

  const requirements = rawReqs.map((r) => verifyRequirementQuotes(SWEET_CRUMB_TEXT, r));
  const questions = [
    { id: 'sc-q1', requirement_id: 'sc-r6', priority: 'high', text: 'You asked to launch ASAP and also noted photos will come later. Should we launch with temporary images on your target date, or wait until your final bakery photos are ready?', rationale: 'Resolves the conflict between launch speed and photo handoff before quoting a schedule.', status: 'open', client_answer: null, followup_question: null, followup_answer: null, followup_count: 0 },
    { id: 'sc-q2', requirement_id: 'sc-r5', priority: 'high', text: 'What maximum budget range works for Sweet Crumb so we can match the scope before starting?', rationale: "'Tight budget' means different things to every business and decides whether custom work or a lean template fits.", status: 'open', client_answer: null, followup_question: null, followup_answer: null, followup_count: 0 },
    { id: 'sc-q3', requirement_id: 'sc-r8', priority: 'high', text: 'Which exact 3 pages should we build (for example: Home, Menu, and Contact, or Home, About, and Order Inquiry)?', rationale: 'Locks page structure and content effort for the 3-page limit.', status: 'open', client_answer: null, followup_question: null, followup_answer: null, followup_count: 0 },
    { id: 'sc-q4', requirement_id: 'sc-r9', priority: 'medium', text: 'Which email address should receive contact form messages, and what fields do visitors need to fill out?', rationale: 'Needed to wire up and test the contact form accurately.', status: 'open', client_answer: null, followup_question: null, followup_answer: null, followup_count: 0 },
    { id: 'sc-q5', requirement_id: 'sc-r10', priority: 'medium', text: 'Do you already own a domain name and hosting account, or should we include setup guidance in the scope?', rationale: 'Prevents surprise hosting costs or launch delays.', status: 'open', client_answer: null, followup_question: null, followup_answer: null, followup_count: 0 },
    { id: 'sc-q6', requirement_id: 'sc-r4', priority: 'medium', text: 'Can you share 1 or 2 websites whose look you like, and confirm whether you already have a logo or brand colours?', rationale: "Turns 'modern, simple' into clear visual direction before design begins.", status: 'open', client_answer: null, followup_question: null, followup_answer: null, followup_count: 0 },
    { id: 'sc-q7', requirement_id: 'sc-r7', priority: 'low', text: 'When do you expect to send the bakery photos, and who is writing the page text?', rationale: 'Sets realistic handoff dates so development does not stall waiting on content.', status: 'open', client_answer: null, followup_question: null, followup_answer: null, followup_count: 0 },
    { id: 'sc-q8', requirement_id: 'sc-r11', priority: 'low', text: 'After launch, will you need simple menu text edits or basic local search setup included?', rationale: 'Clarifies handoff vs. ongoing maintenance expectations.', status: 'open', client_answer: null, followup_question: null, followup_answer: null, followup_count: 0 },
  ];

  const base = {
    id: 'sweet-crumb-demo',
    title: 'Sweet Crumb Bakery Website',
    source_text: SWEET_CRUMB_TEXT,
    source_filename: 'sweet-crumb-message.txt',
    checklist: [...DEFAULT_CHECKLIST],
    analysis_mode: 'sample',
    mode_note: 'Sample result — works without a Gemini API key. Quotes are still verified in code.',
    share_token: 'cl2lHyWyCFfZ4vaFq0TfMhohYFd1jSqYMkNqsFNgAlQ',
    requirements,
    questions,
    clarity_score: computeClarityScore(requirements),
    is_approved: false,
    approved_by: '',
    approved_at: null,
    updated_at: '2026-12-23',
  };
  base.brief_sections = buildBriefSections(base);
  return base;
}

function createPawsProject() {
  const sourceText =
    'Pet grooming clinic called Paws & Co. Needs booking widget, service pricing table, and mobile-friendly layout. Flexible timeline, maybe add e-commerce later.';
  const rawReqs = [
    { id: 'pc-r1', category: 'scope', title: 'Business identity', summary: 'Website is for a pet grooming clinic named Paws & Co.', state: 'confirmed', source_quote: 'Paws & Co.', checklist_item: null },
    { id: 'pc-r2', category: 'features', title: 'Booking widget', summary: 'Include an appointment booking widget.', state: 'confirmed', source_quote: 'booking widget', checklist_item: null },
    { id: 'pc-r3', category: 'timeline', title: 'Flexible timeline', summary: 'No target launch date or milestone given.', state: 'ambiguous', source_quote: 'Flexible timeline', checklist_item: 'Target launch date or concrete milestone' },
    { id: 'pc-r4', category: 'budget', title: 'Budget range not specified', summary: 'No currency range or upper ceiling mentioned.', state: 'missing', source_quote: null, checklist_item: 'Budget range or payment ceiling' },
  ];
  const requirements = rawReqs.map((r) => verifyRequirementQuotes(sourceText, r));
  const questions = [
    {
      id: 'pc-q1',
      requirement_id: 'pc-r3',
      priority: 'high',
      text: 'What target launch window works best for Paws & Co?',
      rationale: 'Anchors design and booking-widget integration.',
      status: 'open',
      client_answer: null,
      followup_question: null,
      followup_answer: null,
      followup_count: 0,
    },
  ];
  const base = {
    id: 'paws-co-sample',
    title: 'Paws & Co. Booking Portal',
    source_text: sourceText,
    source_filename: 'paws-brief.txt',
    checklist: [...DEFAULT_CHECKLIST],
    analysis_mode: 'sample',
    mode_note: 'Sample result — works without a Gemini API key. Quotes are still verified in code.',
    share_token: 'pawsCoShareTokenDemo2026',
    requirements,
    questions,
    clarity_score: computeClarityScore(requirements),
    is_approved: false,
    approved_by: '',
    approved_at: null,
    updated_at: '2026-12-23',
  };
  base.brief_sections = buildBriefSections(base);
  return base;
}

function runDeterministicAnalysis(title, sourceText, checklist) {
  const reqs = [];
  const qs = [];
  const addReq = (r) => {
    const verified = verifyRequirementQuotes(sourceText, r);
    reqs.push(verified);
    return verified;
  };

  const calledMatch = sourceText.match(/called\s+([A-Z][a-zA-Z0-9\s]{1,25})/);
  if (calledMatch) {
    addReq({
      id: `r-id-${Date.now()}`, category: 'scope', title: 'Project or business identity',
      summary: `Client explicitly mentioned "${calledMatch[0].trim()}".`,
      state: 'confirmed', source_quote: calledMatch[0].trim(),
    });
  }

  const vagueChecks = [
    { pattern: /\bASAP\b/i, cat: 'timeline', title: 'Timeline phrased as urgent without a date', summary: 'Client requested fast delivery with no concrete target launch date.', q: 'What exact target date do you need the site live, and are any deadlines tied to an event?', prio: 'high' },
    { pattern: /\bsimple\b/i, cat: 'scope', title: 'Scope simplicity not defined', summary: "The word 'simple' means different things across teams — needs concrete page and feature boundaries.", q: 'What exact pages and features count as part of this first version, and what can wait for later?', prio: 'high' },
    { pattern: /\b(tight budget|budget is tight|low budget|cheap)\b/i, cat: 'budget', title: 'Budget range left unspecified', summary: 'Client hinted at budget limits without giving a currency range or upper cap.', q: 'What maximum budget range works for this project so we can match scope before quoting?', prio: 'high' },
    { pattern: /\bmodern\b/i, cat: 'design', title: 'Visual direction described as modern', summary: "Uses 'modern' without reference sites, colors, or brand guidelines.", q: 'Can you share 1 or 2 websites whose look you like?', prio: 'medium' },
  ];

  vagueChecks.forEach((v, i) => {
    const m = sourceText.match(v.pattern);
    if (m) {
      const r = addReq({
        id: `r-v-${i}-${Date.now()}`, category: v.cat, title: v.title,
        summary: `${v.summary} (Found: "${m[0]}")`,
        state: 'ambiguous', source_quote: m[0],
      });
      qs.push({
        id: `q-v-${i}-${Date.now()}`, requirement_id: r.id, priority: v.prio,
        text: v.q, rationale: 'Turns vague language into concrete, quotable scope.',
        status: 'open', client_answer: null, followup_question: null, followup_answer: null, followup_count: 0,
      });
    }
  });

  const laterMatch = sourceText.match(/photos\s+later\.?/i);
  if (laterMatch && /\bASAP\b/i.test(sourceText)) {
    const asapM = sourceText.match(/\bASAP\b/i);
    const r = addReq({
      id: `r-conf-${Date.now()}`, category: 'timeline', title: 'Launch timing vs. photo readiness',
      summary: "Client asks to launch 'ASAP' while also stating photos will come later.",
      state: 'conflicting', source_quote: asapM[0],
      conflict_side_a_quote: asapM[0], conflict_side_b_quote: laterMatch[0],
    });
    qs.unshift({
      id: `q-conf-${Date.now()}`, requirement_id: r.id, priority: 'high',
      text: 'Should we launch with temporary images on your target date, or wait until final photos are ready?',
      rationale: 'Resolves the conflict before quoting a schedule.',
      status: 'open', client_answer: null, followup_question: null, followup_answer: null, followup_count: 0,
    });
  }

  const lowerSrc = sourceText.toLowerCase();
  checklist.forEach((item, idx) => {
    const keywords = item.toLowerCase().split(/[\s,\/]+/).filter((w) => w.length > 4);
    const covered = keywords.some((kw) => lowerSrc.includes(kw));
    if (!covered) {
      const r = addReq({
        id: `r-m-${idx}-${Date.now()}`, category: 'other', title: item,
        summary: 'Expected by your checklist, but not mentioned in the client message.',
        state: 'missing', source_quote: null, checklist_item: item,
      });
      qs.push({
        id: `q-m-${idx}-${Date.now()}`, requirement_id: r.id, priority: idx < 2 ? 'high' : 'medium',
        text: `Could you clarify: ${item}?`,
        rationale: 'Flagged because it appears on your checklist but is missing from the request.',
        status: 'open', client_answer: null, followup_question: null, followup_answer: null, followup_count: 0,
      });
    }
  });

  const project = {
    id: `proj-${Date.now()}`,
    title: title.trim() || 'Untitled Project',
    source_text: sourceText,
    source_filename: null,
    checklist,
    analysis_mode: 'limited',
    mode_note: 'No Gemini API key configured in browser preview — running deterministic checklist & vague-term matching.',
    share_token: Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2),
    requirements: reqs,
    questions: qs,
    clarity_score: computeClarityScore(reqs),
    is_approved: false,
    approved_by: '',
    approved_at: null,
    updated_at: '2026-12-23',
  };
  project.brief_sections = buildBriefSections(project);
  return project;
}

function Toast({ message, type = 'success', onClose }) {
  if (!message) return null;
  const styles =
    type === 'warning'
      ? 'bg-amber-500/20 border-amber-400/40 text-amber-100'
      : 'bg-emerald-500/20 border-emerald-400/40 text-emerald-100';
  return (
    <div className="fixed bottom-5 right-5 z-50 animate-kinetic">
      <div className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border backdrop-blur-xl shadow-2xl text-xs sm:text-sm font-semibold ${styles}`}>
        {type === 'warning' ? <Icons.AlertTriangle className="w-4 h-4 text-amber-300 shrink-0" /> : <Icons.CheckCircle className="w-4 h-4 text-emerald-300 shrink-0" />}
        <span>{message}</span>
        <button onClick={onClose} className="ml-2 opacity-70 hover:opacity-100" aria-label="Dismiss notification">
          <Icons.X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

function BrandMark({ onClick }) {
  return (
    <button onClick={onClick} className="flex items-center gap-2.5 text-left group focus:outline-none">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-400 p-[1.5px] shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
        <div className="w-full h-full rounded-[10px] bg-[#0B1120] flex items-center justify-center">
          <Icons.ShieldCheck className="w-4 h-4 text-cyan-300" />
        </div>
      </div>
      <span className="font-editorial font-bold tracking-tight text-white text-xl">
        Scope<span className="italic bg-gradient-to-r from-indigo-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">Check</span>
      </span>
    </button>
  );
}

function StateBadge({ state }) {
  const meta = STATE_META[state] || STATE_META.needs_confirmation;
  const BadgeIcon = meta.Icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border backdrop-blur-sm ${meta.badge}`}>
      <BadgeIcon className="w-3.5 h-3.5" />
      {meta.label}
    </span>
  );
}

function ClarityMeter({ score }) {
  const gradient =
    score >= 75
      ? 'from-emerald-400 to-cyan-400'
      : score >= 45
      ? 'from-amber-400 to-orange-400'
      : 'from-rose-500 to-pink-400';
  const textColor =
    score >= 75 ? 'text-emerald-300' : score >= 45 ? 'text-amber-300' : 'text-rose-300';
  return (
    <div className="flex items-center gap-3 min-w-[175px]">
      <div className="flex-1">
        <div className="flex justify-between text-[11px] font-medium text-slate-400 mb-1">
          <span>Clarity Score</span>
          <span className={`font-bold ${textColor}`}>{score}%</span>
        </div>
        <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden border border-white/10">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${gradient} transition-all duration-700`}
            style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function KineticHeroTitle() {
  const phrases = [
    { text: 'Receipts, not guesses.', italic: true },
    { text: 'Zero silent assumptions.', italic: false },
    { text: 'Clarity before code.', italic: true },
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, 2900);
    return () => clearInterval(id);
  }, []);

  const current = phrases[index];

  return (
    <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.65rem] font-semibold tracking-tight leading-[1.06] text-white">
      <span className="block text-slate-100">Audit every promise before you write line one.</span>
      <span
        key={index}
        className={`animate-kinetic animate-shimmer inline-flex items-baseline gap-1.5 mt-3 bg-gradient-to-r from-indigo-300 via-cyan-200 to-amber-200 bg-clip-text text-transparent pb-1 ${
          current.italic ? 'italic' : ''
        }`}
      >
        <span>{current.text}</span>
        <span
          aria-hidden="true"
          className="animate-caret inline-block w-[3px] h-[0.82em] bg-cyan-300 rounded-full translate-y-1"
        />
      </span>
    </h1>
  );
}

function VagueMarquee() {
  const items = [...VAGUE_PHRASES, ...VAGUE_PHRASES];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] backdrop-blur-md py-3.5">
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#060913] to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#060913] to-transparent z-10" />
      <div className="animate-marquee gap-4 items-center">
        {items.map((phrase, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-evidence text-slate-300 whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            "{phrase}"
          </span>
        ))}
      </div>
    </div>
  );
}

function ScannerGraphic() {
  const [active, setActive] = useState('conflicting');
  const snippets = [
    { key: 'confirmed', text: 'Small bakery called Sweet Crumb.' },
    { key: 'ambiguous', text: 'Modern, simple website' },
    { key: 'confirmed', text: 'contact form, 3 pages.' },
    { key: 'conflicting', text: 'ASAP' },
    { key: 'ambiguous', text: 'tight budget.' },
    { key: 'conflicting', text: 'Photos later.' },
  ];

  return (
    <div className="animate-float-card relative bg-white/[0.04] backdrop-blur-xl rounded-2xl border border-white/15 shadow-2xl shadow-indigo-950/50 overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 z-20 h-[2px] animate-scan-beam bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_20px_rgba(34,211,238,0.9)]" />

      <div className="px-4 py-3 bg-white/[0.04] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
        </div>
        <span className="text-[11px] font-evidence text-slate-400">sweet-crumb-message.txt</span>
        <span className="text-[10px] font-evidence uppercase tracking-wider text-cyan-300 bg-cyan-500/15 border border-cyan-400/30 px-2 py-0.5 rounded-full">
          Evidence Scanner
        </span>
      </div>

      <div className="p-6">
        <p className="text-sm sm:text-[15px] leading-loose text-slate-200 font-evidence">
          {snippets.map((s, i) => {
            const meta = STATE_META[s.key];
            const isSel = active === s.key;
            return (
              <span
                key={i}
                onMouseEnter={() => setActive(s.key)}
                onClick={() => setActive(s.key)}
                className={`cursor-pointer rounded px-1.5 py-0.5 mr-1.5 transition-all inline-block mb-1 ${meta.highlight} ${isSel ? 'ring-2 ring-cyan-300/60 scale-[1.02]' : 'opacity-80 hover:opacity-100'}`}
              >
                {s.text}
              </span>
            );
          })}
        </p>

        <div className="mt-6 pt-4 border-t border-white/10 space-y-3">
          <div className="flex flex-wrap gap-2">
            {['confirmed', 'ambiguous', 'conflicting', 'missing'].map((k) => (
              <button
                key={k}
                onClick={() => setActive(k)}
                className={`transition-all rounded-full ${active === k ? 'ring-2 ring-indigo-400/60 scale-105' : 'opacity-65 hover:opacity-100'}`}
              >
                <StateBadge state={k} />
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{STATE_META[active].description}</p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// PAGES
// ============================================================================
function LandingPage({ onTryDemo, onNewProject, onDashboard, onOpenAuth, user }) {
  const [selectedState, setSelectedState] = useState('conflicting');

  const steps = [
    { num: '01', title: 'Extract', desc: 'Pulls atomic requirements and exact quotes. Client text is wrapped in <client_request_data> tags so it is treated strictly as data.' },
    { num: '02', title: 'Compare', desc: 'Matches extracted items against your freelancer checklist and flags every missing requirement.' },
    { num: '03', title: 'Classify', desc: 'Code verifies every quote against the original text. Unverified quotes cannot remain Confirmed. Conflicts keep Side A and Side B.' },
    { num: '04', title: 'Question', desc: 'Generates prioritised (High / Medium / Low), deduplicated questions linked directly to each requirement.' },
    { num: '05', title: 'Build Brief', desc: 'Unresolved details stay written literally as "To be confirmed". Freelancer approval is required before export.' },
  ];

  const team = [
    { name: 'Sanyog Ghayal', role: 'Frontend', initials: 'SG', color: 'from-indigo-500 to-cyan-400' },
    { name: 'Om Chaudhari', role: 'Backend', initials: 'OC', color: 'from-emerald-500 to-teal-400' },
    { name: 'Ishant Shitole', role: 'AI Features', initials: 'IS', color: 'from-purple-500 to-pink-400' },
    { name: 'Gaurav Mane', role: 'Research', initials: 'GM', color: 'from-amber-400 to-orange-500' },
  ];

  return (
    <div>
      <header className="sticky top-0 z-30 bg-[#060913]/75 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <BrandMark onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a href="#how-it-works" className="hover:text-cyan-300 transition-colors">How it works</a>
            <a href="#states" className="hover:text-cyan-300 transition-colors">States</a>
            <a href="#team" className="hover:text-cyan-300 transition-colors">Team Cognito</a>
          </nav>
          <div className="flex items-center gap-2.5">
            {user ? (
              <button onClick={onDashboard} className="px-3.5 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 rounded-lg transition-colors flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 text-[#060913] text-[10px] font-bold flex items-center justify-center">
                  {user.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
                </span>
                Dashboard
              </button>
            ) : (
              <button onClick={onOpenAuth} className="px-3.5 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 rounded-lg transition-colors flex items-center gap-1.5">
                <Icons.LogIn className="w-4 h-4 text-cyan-300" />
                Sign In
              </button>
            )}
            <button
              onClick={onTryDemo}
              className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 rounded-lg shadow-lg shadow-indigo-500/25 transition-all flex items-center gap-1.5"
            >
              Try the bakery demo
              <Icons.ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-16 sm:pt-24 sm:pb-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 text-xs font-evidence mb-6 backdrop-blur-md">
              <Icons.Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              Team Cognito · JSPM RSCOE · Zero silent assumptions
            </div>
            <KineticHeroTitle />
            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed">
              ScopeCheck turns raw client threads into verified, editable briefs. Every claim links back to a quote checked in code, conflicts keep both sides visible, checklist gaps surface early, and exports stay locked until you sign off.
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <button
                onClick={onTryDemo}
                className="px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 hover:opacity-95 rounded-xl shadow-xl shadow-indigo-500/30 transition-all hover:scale-[1.02] flex items-center gap-2"
              >
                Try the bakery demo
                <Icons.ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onNewProject}
                className="px-6 py-3.5 text-sm font-semibold text-slate-100 bg-white/[0.06] border border-white/15 hover:bg-white/[0.12] rounded-xl backdrop-blur-md transition-all flex items-center gap-2"
              >
                <Icons.Plus className="w-4 h-4 text-cyan-300" />
                Start New Project
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <ScannerGraphic />
          </div>
        </div>
      </section>

      <VagueMarquee />

      <section id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-evidence font-semibold uppercase tracking-widest text-cyan-400">Editorial Pipeline</span>
          <h2 className="font-editorial mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-white">Five stages, every receipt checked</h2>
          <p className="mt-3 text-slate-400">No polite guesswork. Each pass is inspectable and gated by code-level quote verification.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((s) => (
            <div key={s.num} className="group p-5 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 hover:bg-white/[0.07] transition-all">
              <span className="text-xs font-evidence font-semibold text-indigo-400 group-hover:text-cyan-300 transition-colors">{s.num}</span>
              <h3 className="font-editorial mt-2.5 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="states" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-evidence font-semibold uppercase tracking-widest text-purple-400">Provenance States</span>
          <h2 className="font-editorial mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-white">Five states, zero euphemisms</h2>
          <p className="mt-3 text-slate-400">Color, icon, and label always ship together so reviewers never misread a draft.</p>
        </div>
        <div className="flex flex-wrap gap-2.5 mb-6">
          {Object.keys(STATE_META).map((key) => (
            <button
              key={key}
              onClick={() => setSelectedState(key)}
              className={`rounded-full transition-all ${selectedState === key ? 'ring-2 ring-cyan-300/70 scale-105' : 'opacity-70 hover:opacity-100'}`}
            >
              <StateBadge state={key} />
            </button>
          ))}
        </div>
        <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-xl">
          <StateBadge state={selectedState} />
          <h3 className="font-editorial mt-4 text-2xl font-semibold text-white">{STATE_META[selectedState].label}</h3>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            {STATE_META[selectedState].description}
          </p>
        </div>
      </section>

      <section id="team" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-evidence font-semibold uppercase tracking-widest text-indigo-400">Hackathon Round 2</span>
          <h2 className="font-editorial mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-white italic">Team Cognito</h2>
          <p className="mt-2 text-slate-400">JSPM RSCOE</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((m) => (
            <div key={m.name} className="p-5 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-white/25 transition-all flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${m.color} flex items-center justify-center font-evidence font-bold text-sm text-[#060913] shadow-lg`}>
                {m.initials}
              </div>
              <div>
                <div className="font-bold text-white text-sm">{m.name}</div>
                <div className="text-xs font-evidence text-slate-400 mt-0.5">{m.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-24">
        <div className="rounded-3xl p-8 sm:p-12 text-center bg-gradient-to-br from-indigo-600/25 via-purple-600/20 to-cyan-500/20 backdrop-blur-xl border border-white/15 shadow-2xl">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-white">Put the receipts in the brief before kickoff.</h2>
          <p className="mt-3 text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
            Open the Sweet Crumb Bakery sample to inspect verified quotes, side-by-side conflicts, single follow-up prompts, and approval-gated Markdown export.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button onClick={onTryDemo} className="px-7 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 rounded-xl shadow-xl shadow-indigo-500/30 transition-all hover:scale-[1.03]">
              Try the bakery demo
            </button>
            <button onClick={onNewProject} className="px-7 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-xl transition-all">
              Start New Project
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function AuthPage({ onSignIn, onBack }) {
  const [mode, setMode] = useState('signin');
  const [accountType, setAccountType] = useState('freelancer');
  const [name, setName] = useState('Sanyog Ghayal');
  const [email, setEmail] = useState('sanyog@teamcognito.dev');
  const [password, setPassword] = useState('••••••••••');
  const [role, setRole] = useState('Freelancer / Agency Lead');

  const handleAccountTypeChange = (type) => {
    setAccountType(type);
    if (type === 'client') {
      setName('Maya Patel (Sweet Crumb)');
      setEmail('maya@sweetcrumb.bakery');
      setRole('Client / Project Owner');
    } else {
      setName('Sanyog Ghayal');
      setEmail('sanyog@teamcognito.dev');
      setRole('Freelancer / Agency Lead');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSignIn({
      name: mode === 'signup' && name.trim() ? name.trim() : name.trim() || email.split('@')[0] || 'User',
      email: email.trim() || 'demo@scopecheck.app',
      role,
      accountType,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-[#060913]/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <BrandMark onClick={onBack} />
          <button onClick={onBack} className="text-sm font-medium text-slate-300 hover:text-white flex items-center gap-1.5">
            <Icons.ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-4xl w-full grid md:grid-cols-12 rounded-3xl overflow-hidden bg-white/[0.04] backdrop-blur-2xl border border-white/15 shadow-2xl shadow-indigo-950/60">
          <div className="md:col-span-5 p-8 bg-gradient-to-br from-indigo-600/30 via-purple-600/20 to-cyan-500/20 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-evidence text-cyan-200 mb-6">
                <Icons.Lock className="w-3 h-3" />
                Zero-leak workspace
              </div>
              <h2 className="font-editorial text-3xl font-semibold text-white leading-tight">
                Clarity before code. <span className="italic text-cyan-200">Every time.</span>
              </h2>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                Sign in to manage verified client briefs, share clarification links, track clarity scores, and export approved Markdown specs.
              </p>
            </div>
            <div className="mt-8 space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center gap-2"><Icons.CheckCircle className="w-4 h-4 text-emerald-400" /> Code-verified quote provenance</div>
              <div className="flex items-center gap-2"><Icons.CheckCircle className="w-4 h-4 text-cyan-400" /> Side A / Side B conflict tracking</div>
              <div className="flex items-center gap-2"><Icons.CheckCircle className="w-4 h-4 text-purple-400" /> Dedicated Freelancer &amp; Client portals</div>
            </div>
          </div>

          <div className="md:col-span-7 p-8">
            <div className="mb-4">
              <label className="block text-[11px] font-evidence uppercase tracking-wider text-slate-400 mb-2">
                Continue as
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleAccountTypeChange('freelancer')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    accountType === 'freelancer'
                      ? 'bg-indigo-500/20 border-cyan-400/70 text-white shadow-lg shadow-indigo-500/10'
                      : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="text-xs font-bold flex items-center gap-1.5">
                    <Icons.ShieldCheck className="w-3.5 h-3.5 text-cyan-300" />
                    Freelancer
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Analyze briefs &amp; approve scope</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleAccountTypeChange('client')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    accountType === 'client'
                      ? 'bg-emerald-500/15 border-emerald-400/70 text-white shadow-lg shadow-emerald-500/10'
                      : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="text-xs font-bold flex items-center gap-1.5">
                    <Icons.MessageSquare className="w-3.5 h-3.5 text-emerald-300" />
                    Client
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Answer questions &amp; confirm details</div>
                </button>
              </div>
            </div>

            <div className="flex gap-2 p-1 rounded-xl bg-white/[0.05] border border-white/10 mb-5">
              {['signin', 'signup'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${mode === m ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                >
                  {m === 'signin' ? 'Sign In' : 'Create Account'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name</label>
                  <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white outline-none focus:ring-2 focus:ring-cyan-400" />
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Work Email</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white outline-none focus:ring-2 focus:ring-cyan-400" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white outline-none focus:ring-2 focus:ring-cyan-400" />
              </div>
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Role</label>
                  <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-[#0B1120] border border-white/15 text-sm text-white outline-none focus:ring-2 focus:ring-cyan-400">
                    <option>Freelancer / Agency Lead</option>
                    <option>Client / Project Owner</option>
                    <option>Product Manager</option>
                    <option>Hackathon Judge / Reviewer</option>
                  </select>
                </div>
              )}

              <button type="submit" className="w-full py-3 text-sm font-bold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 hover:opacity-95 rounded-xl shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all">
                <Icons.LogIn className="w-4 h-4" />
                {mode === 'signin'
                  ? `Sign In as ${accountType === 'client' ? 'Client' : 'Freelancer'}`
                  : `Create ${accountType === 'client' ? 'Client' : 'Freelancer'} Account`}
              </button>
            </form>

            <div className="my-5 flex items-center gap-3 text-[11px] text-slate-500">
              <div className="flex-1 h-px bg-white/10" />
              <span>OR INSTANT DEMO ACCESS</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            <div className="grid sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onSignIn({ name: 'Sanyog Ghayal (Demo)', email: 'judge@jspmrscoe.edu', role: 'Freelancer', accountType: 'freelancer' })}
                className="w-full py-2.5 px-3 text-xs font-semibold text-cyan-200 bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 rounded-xl transition-all flex items-center justify-center gap-1.5"
              >
                <Icons.Sparkles className="w-3.5 h-3.5" />
                Demo Freelancer
              </button>
              <button
                type="button"
                onClick={() => onSignIn({ name: 'Sweet Crumb Client', email: 'maya@sweetcrumb.bakery', role: 'Client', accountType: 'client' })}
                className="w-full py-2.5 px-3 text-xs font-semibold text-emerald-200 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 rounded-xl transition-all flex items-center justify-center gap-1.5"
              >
                <Icons.MessageSquare className="w-3.5 h-3.5" />
                Demo Client
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function DashboardPage({ projects, user, onSignOut, onOpenProject, onNewProject, onBackHome }) {
  const avgClarity = projects.length
    ? Math.round(projects.reduce((s, p) => s + p.clarity_score, 0) / projects.length)
    : 0;
  const totalOpenQs = projects.reduce((s, p) => s + p.questions.filter((q) => q.status !== 'answered').length, 0);
  const totalConflicts = projects.reduce((s, p) => s + p.requirements.filter((r) => r.state === 'conflicting').length, 0);
  const approvedCount = projects.filter((p) => p.is_approved).length;

  return (
    <div>
      <header className="bg-[#060913]/80 backdrop-blur-xl border-b border-white/10 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <BrandMark onClick={onBackHome} />
          <div className="flex items-center gap-3">
            {user && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs text-slate-200">
                <span>{user.name}</span>
                <button onClick={onSignOut} className="text-slate-400 hover:text-rose-300" title="Sign Out">
                  <Icons.LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            <button onClick={onNewProject} className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 rounded-lg shadow-lg shadow-indigo-500/20 flex items-center gap-1.5">
              <Icons.Plus className="w-4 h-4" />
              New Project
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-editorial text-3xl font-semibold text-white">Your Projects</h1>
            <p className="text-sm text-slate-400 mt-1">Select a project to review verified quotes, resolve open questions, and approve the final brief.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-9">
          {[
            { label: 'Avg. Clarity Score', value: `${avgClarity}%`, accent: 'text-cyan-300', Icon: Icons.BarChart },
            { label: 'Open Questions', value: totalOpenQs, accent: 'text-amber-300', Icon: Icons.MessageSquare },
            { label: 'Conflicts Caught', value: totalConflicts, accent: 'text-rose-300', Icon: Icons.Split },
            { label: 'Approved Briefs', value: approvedCount, accent: 'text-emerald-300', Icon: Icons.ShieldCheck },
          ].map((stat) => (
            <div key={stat.label} className="p-4 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                <span>{stat.label}</span>
                <stat.Icon className={`w-4 h-4 ${stat.accent}`} />
              </div>
              <div className={`text-2xl font-extrabold font-evidence ${stat.accent}`}>{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => {
            const openCount = p.questions.filter((q) => q.status !== 'answered').length;
            return (
              <div
                key={p.id}
                onClick={() => onOpenProject(p.id)}
                className="group bg-white/[0.04] backdrop-blur-xl rounded-2xl border border-white/10 p-6 hover:border-cyan-400/50 hover:bg-white/[0.07] transition-all cursor-pointer flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-bold text-white text-xl group-hover:text-cyan-200 transition-colors">{p.title}</h2>
                    <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${p.analysis_mode === 'sample' ? 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30' : 'bg-amber-500/15 text-amber-300 border-amber-400/30'}`}>
                      {p.analysis_mode === 'sample' ? 'Sample result' : 'Limited mode'}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-slate-400 line-clamp-2 italic">"{p.source_text}"</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                  <ClarityMeter score={p.clarity_score} />
                  <div className="text-right text-xs text-slate-400 whitespace-nowrap">
                    <div className="font-semibold text-slate-200">{openCount} open question{openCount === 1 ? '' : 's'}</div>
                    <div className={p.is_approved ? 'text-emerald-400' : 'text-amber-300'}>
                      {p.is_approved ? 'Approved' : 'Draft brief'}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

function NewProjectPage({ onCancel, onCreate }) {
  const [title, setTitle] = useState('');
  const [sourceText, setSourceText] = useState('');
  const [checklist, setChecklist] = useState([...DEFAULT_CHECKLIST]);
  const [newItem, setNewItem] = useState('');
  const [stageIdx, setStageIdx] = useState(-1);

  const stages = [
    { key: 'extract', label: 'Extract', desc: 'Wrapping client text in <client_request_data> tags and pulling quotes' },
    { key: 'compare', label: 'Compare', desc: 'Checking extracted items against your freelancer checklist' },
    { key: 'classify', label: 'Classify', desc: 'Programmatically verifying quotes and flagging conflicts' },
    { key: 'question', label: 'Question', desc: 'Generating prioritised, deduplicated clarification questions' },
    { key: 'brief', label: 'Build Brief', desc: 'Writing unresolved details literally as "To be confirmed"' },
  ];

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!sourceText.trim()) return;
    setStageIdx(0);
    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      if (current >= stages.length) {
        clearInterval(timer);
        const proj = runDeterministicAnalysis(title, sourceText, checklist);
        onCreate(proj);
      } else {
        setStageIdx(current);
      }
    }, 550);
  };

  if (stageIdx >= 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-white/[0.05] backdrop-blur-2xl rounded-3xl border border-white/15 shadow-2xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-extrabold text-white">Running ScopeCheck Pipeline</h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
              Stage {stageIdx + 1}/5
            </span>
          </div>
          <div className="space-y-3">
            {stages.map((s, idx) => {
              const done = idx < stageIdx;
              const active = idx === stageIdx;
              return (
                <div
                  key={s.key}
                  className={`p-4 rounded-xl border flex items-start gap-3.5 transition-all ${
                    active ? 'bg-indigo-500/20 border-cyan-400/50 shadow-lg shadow-indigo-500/20'
                      : done ? 'bg-emerald-500/10 border-emerald-400/30'
                      : 'bg-white/[0.02] border-white/10 opacity-50'
                  }`}
                >
                  <div className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${done ? 'bg-emerald-400 text-[#060913]' : active ? 'bg-cyan-400 text-[#060913] animate-pulse' : 'bg-white/10 text-slate-400'}`}>
                    {done ? <Icons.Check className="w-3.5 h-3.5" /> : idx + 1}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{s.label}</div>
                    <div className="text-xs text-slate-300 mt-0.5">{s.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <header className="bg-[#060913]/80 backdrop-blur-xl border-b border-white/10 sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <button onClick={onCancel} className="flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white">
            <Icons.ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30">
            Limited mode (Local Verification)
          </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <form onSubmit={handleAnalyze} className="bg-white/[0.04] backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="font-editorial text-2xl font-semibold text-white">New Project Analysis</h1>
              <p className="text-sm text-slate-400 mt-1">Paste any client email, chat, or brief. Quotes will be verified verbatim.</p>
            </div>
            <button
              type="button"
              onClick={() => { setTitle('Sweet Crumb Bakery Website'); setSourceText(SWEET_CRUMB_TEXT); }}
              className="px-3.5 py-2 text-xs font-semibold text-cyan-300 bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 rounded-lg transition-colors"
            >
              Fill Sweet Crumb sample
            </button>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-1.5">Project Title</label>
            <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Sweet Crumb Bakery Website" className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 outline-none" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-1.5">Client Request</label>
            <textarea required rows={5} value={sourceText} onChange={(e) => setSourceText(e.target.value)} placeholder="Paste the client's raw message here..." className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 outline-none" />
            <label className="mt-2.5 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-white/20 bg-white/[0.02] hover:bg-white/[0.05] text-xs text-slate-400 hover:text-cyan-200 cursor-pointer transition-colors">
              <Icons.Upload className="w-3.5 h-3.5" />
              <span>Upload .txt client brief (max 5 MB)</span>
              <input
                type="file"
                accept=".txt,.md"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = (ev) => {
                    if (typeof ev.target?.result === 'string') {
                      setSourceText(ev.target.result);
                      if (!title.trim()) setTitle(file.name.replace(/\.(txt|md)$/i, ''));
                    }
                  };
                  reader.readAsText(file);
                }}
              />
            </label>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-2">Freelancer Checklist ({checklist.length} items)</label>
            <div className="space-y-2 mb-3">
              {checklist.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between gap-2 px-3.5 py-2 bg-white/[0.03] border border-white/10 rounded-lg text-sm text-slate-300">
                  <span>{item}</span>
                  <button type="button" onClick={() => setChecklist(checklist.filter((_, i) => i !== idx))} className="text-slate-500 hover:text-rose-400 transition-colors" title="Remove item">
                    <Icons.Trash className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" value={newItem} onChange={(e) => setNewItem(e.target.value)} placeholder="Add a custom checklist item..." className="flex-1 px-3.5 py-2 rounded-lg bg-white/[0.05] border border-white/15 text-sm text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-cyan-400" />
              <button
                type="button"
                onClick={() => { if (newItem.trim()) { setChecklist([...checklist, newItem.trim()]); setNewItem(''); } }}
                className="px-4 py-2 text-sm font-semibold text-slate-200 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
              >
                Add
              </button>
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button type="button" onClick={onCancel} className="px-4 py-2.5 text-sm font-medium text-slate-400 hover:text-white hover:bg-white/10 rounded-lg">Cancel</button>
            <button type="submit" className="px-6 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 rounded-xl shadow-lg shadow-indigo-500/25 flex items-center gap-2">
              Run Analysis
              <Icons.ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

function SourceTextViewer({ sourceText, requirements, selectedReqId, onSelectReq }) {
  const activeReq = requirements.find((r) => r.id === selectedReqId);
  const highlightRanges = useMemo(() => {
    const ranges = [];
    if (activeReq) {
      if (activeReq.state === 'conflicting') {
        if (activeReq.conflict_side_a_verified && activeReq.conflict_side_a_start !== null) {
          ranges.push({ start: activeReq.conflict_side_a_start, end: activeReq.conflict_side_a_end, state: 'conflicting', reqId: activeReq.id });
        }
        if (activeReq.conflict_side_b_verified && activeReq.conflict_side_b_start !== null) {
          ranges.push({ start: activeReq.conflict_side_b_start, end: activeReq.conflict_side_b_end, state: 'conflicting', reqId: activeReq.id });
        }
      } else if (activeReq.quote_verified && activeReq.quote_start !== null) {
        ranges.push({ start: activeReq.quote_start, end: activeReq.quote_end, state: activeReq.state, reqId: activeReq.id });
      }
    } else {
      requirements.forEach((r) => {
        if (r.quote_verified && r.quote_start !== null) {
          ranges.push({ start: r.quote_start, end: r.quote_end, state: r.state, reqId: r.id });
        }
      });
    }
    ranges.sort((a, b) => a.start - b.start);
    const merged = [];
    ranges.forEach((r) => {
      if (!merged.length || r.start >= merged[merged.length - 1].end) merged.push(r);
    });
    return merged;
  }, [activeReq, requirements]);

  const parts = [];
  let cursor = 0;
  highlightRanges.forEach((rg, idx) => {
    if (rg.start > cursor) parts.push(<span key={`t-${idx}`}>{sourceText.slice(cursor, rg.start)}</span>);
    const meta = STATE_META[rg.state] || STATE_META.needs_confirmation;
    parts.push(
      <mark key={`h-${idx}`} onClick={() => onSelectReq(rg.reqId)} className={`cursor-pointer rounded px-1 py-0.5 transition-all ${meta.highlight}`} title="Click to view linked requirement">
        {sourceText.slice(rg.start, rg.end)}
      </mark>
    );
    cursor = rg.end;
  });
  if (cursor < sourceText.length) parts.push(<span key="t-end">{sourceText.slice(cursor)}</span>);

  return (
    <div className="bg-white/[0.04] backdrop-blur-xl rounded-2xl border border-white/10 shadow-xl overflow-hidden sticky top-28">
      <div className="px-4 py-3 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
          <Icons.FileText className="w-4 h-4 text-cyan-300" />
          Original Client Request
        </div>
        {selectedReqId && (
          <button onClick={() => onSelectReq(null)} className="text-[11px] font-semibold text-cyan-300 hover:underline">Show all quotes</button>
        )}
      </div>
      <div className="p-5">
        <p className="text-sm sm:text-base leading-relaxed text-slate-200 whitespace-pre-wrap">{parts}</p>
        <div className="mt-5 pt-3 border-t border-white/10 text-[11px] text-slate-400 flex items-center justify-between gap-2">
          <span>Wrapped in <code className="bg-white/10 text-cyan-200 px-1.5 py-0.5 rounded">&lt;client_request_data&gt;</code></span>
          <span>{sourceText.length} chars</span>
        </div>
      </div>
    </div>
  );
}

function RequirementCard({ req, isSelected, onSelect, onConfirmManually }) {
  return (
    <div
      onClick={() => onSelect(req.id)}
      className={`bg-white/[0.04] backdrop-blur-xl rounded-2xl border p-4 transition-all cursor-pointer ${isSelected ? 'border-cyan-400/70 ring-2 ring-cyan-400/20 bg-white/[0.07]' : 'border-white/10 hover:border-white/25'}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <StateBadge state={req.state} />
        <div className="flex items-center gap-2">
          {req.source_quote && (
            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${req.quote_verified ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30' : 'bg-rose-500/15 text-rose-300 border-rose-400/30'}`}>
              {req.quote_verified ? 'Verified quote' : 'Unverified quote'}
            </span>
          )}
          <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">{req.category}</span>
        </div>
      </div>

      <h3 className="font-bold text-white text-sm">{req.title}</h3>
      <p className="text-xs text-slate-300 mt-1 leading-relaxed">{req.summary}</p>

      {req.state === 'conflicting' && (
        <div className="mt-3 grid sm:grid-cols-2 gap-2">
          <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-400/30 text-xs">
            <span className="font-bold text-rose-300 block mb-0.5">Side A</span>
            <span className="text-rose-100 italic">"{req.conflict_side_a_quote}"</span>
          </div>
          <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-400/30 text-xs">
            <span className="font-bold text-rose-300 block mb-0.5">Side B</span>
            <span className="text-rose-100 italic">"{req.conflict_side_b_quote}"</span>
          </div>
        </div>
      )}

      {req.source_quote && req.state !== 'conflicting' && (
        <div className="mt-2.5 px-3 py-1.5 bg-white/[0.04] border-l-2 border-cyan-400/60 text-xs font-evidence text-slate-300 italic rounded-r-lg">
          "{req.source_quote}"
        </div>
      )}

      {(req.client_answer || req.resolved_note) && (
        <div className="mt-2.5 px-3 py-1.5 bg-emerald-500/15 border border-emerald-400/30 rounded-lg text-xs text-emerald-200">
          {req.client_answer ? `Client confirmed: ${req.client_answer}` : req.resolved_note}
        </div>
      )}

      {req.state !== 'confirmed' && (
        <div className="mt-3 pt-2.5 border-t border-white/10 flex justify-end">
          <button
            onClick={(e) => { e.stopPropagation(); onConfirmManually(req.id); }}
            className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 flex items-center gap-1"
          >
            <Icons.CheckCircle className="w-3.5 h-3.5" />
            Confirm manually
          </button>
        </div>
      )}
    </div>
  );
}

function QuestionsPanel({ questions, requirements, onSubmitAnswer }) {
  const [drafts, setDrafts] = useState({});
  const sorted = [...questions].sort((a, b) => ({ high: 0, medium: 1, low: 2 }[a.priority] ?? 3) - ({ high: 0, medium: 1, low: 2 }[b.priority] ?? 3));

  return (
    <div className="space-y-4">
      {sorted.map((q) => {
        const linked = requirements.find((r) => r.id === q.requirement_id);
        const prio = PRIORITY_META[q.priority] || PRIORITY_META.medium;
        const needsFollowup = q.status === 'followup';

        return (
          <div key={q.id} className="bg-white/[0.04] backdrop-blur-xl rounded-2xl border border-white/10 p-5 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2.5">
                <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${prio.cls}`}>{prio.label} Priority</span>
                {linked && <span className="text-xs text-slate-400">Linked to: <strong className="text-slate-200">{linked.title}</strong></span>}
              </div>
              <span className={`text-xs font-semibold ${q.status === 'answered' ? 'text-emerald-300' : needsFollowup ? 'text-amber-300' : 'text-slate-400'}`}>
                {q.status === 'answered' ? 'Answered' : needsFollowup ? 'Follow-up needed' : 'Open'}
              </span>
            </div>

            <h3 className="text-sm font-bold text-white leading-snug">{q.text}</h3>
            <p className="text-xs text-slate-400 mt-1">{q.rationale}</p>

            {q.client_answer && (
              <div className="mt-3 p-3 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-slate-200">
                <span className="font-semibold text-white">Client answer:</span> {q.client_answer}
              </div>
            )}

            {needsFollowup && q.followup_question && (
              <div className="mt-3 p-3 rounded-xl bg-amber-500/15 border border-amber-400/30 text-xs text-amber-200">
                <span className="font-bold">Single follow-up ({q.followup_count}/1):</span> {q.followup_question}
              </div>
            )}

            {q.followup_answer && (
              <div className="mt-2 p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-xs text-emerald-200">
                <span className="font-bold">Follow-up answer:</span> {q.followup_answer}
              </div>
            )}

            {q.status !== 'answered' && (
              <div className="mt-4 flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={drafts[q.id] || ''}
                  onChange={(e) => setDrafts({ ...drafts, [q.id]: e.target.value })}
                  placeholder={needsFollowup ? 'Provide a concrete date, budget, or choice...' : 'Try typing "soon" to test vague-answer follow-up'}
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-xs sm:text-sm text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-cyan-400"
                />
                <button
                  onClick={() => {
                    const val = (drafts[q.id] || '').trim();
                    if (!val) return;
                    onSubmitAnswer(q.id, val);
                    setDrafts({ ...drafts, [q.id]: '' });
                  }}
                  className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-500/20"
                >
                  <Icons.Send className="w-3.5 h-3.5" />
                  Submit Answer
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function BriefEditor({ project, onUpdateSection, onApprove, onDownloadMarkdown }) {
  const [approver, setApprover] = useState(project.approved_by || 'Sanyog');
  const unconfirmedCount = project.requirements.filter((r) => r.state !== 'confirmed').length;

  return (
    <div className="space-y-6">
      <div className="bg-white/[0.04] backdrop-blur-xl rounded-2xl border border-white/10 p-5 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-white">Freelancer Approval Gate</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {project.is_approved ? `Approved by ${project.approved_by} on ${project.approved_at}.` : `${unconfirmedCount} item(s) remain unresolved and written literally as "To be confirmed".`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <input type="text" value={approver} onChange={(e) => setApprover(e.target.value)} placeholder="Your name" className="px-3.5 py-2 text-sm bg-white/[0.05] border border-white/15 rounded-lg text-white w-36 outline-none focus:ring-2 focus:ring-cyan-400" />
          <button
            onClick={() => onApprove(approver || 'Freelancer')}
            className={`px-4 py-2 text-sm font-bold rounded-lg flex items-center gap-1.5 transition-all ${project.is_approved ? 'bg-emerald-500 text-[#060913]' : 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white hover:from-indigo-400 hover:to-cyan-400'}`}
          >
            <Icons.ShieldCheck className="w-4 h-4" />
            {project.is_approved ? 'Approved' : 'Approve Brief'}
          </button>
          <button onClick={onDownloadMarkdown} className="px-4 py-2 text-sm font-semibold text-slate-200 bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg flex items-center gap-1.5">
            <Icons.Download className="w-4 h-4" />
            Download .md
          </button>
        </div>
      </div>

      <div className="grid gap-4">
        {project.brief_sections.map((sec, idx) => (
          <div key={sec.heading} className="bg-white/[0.04] backdrop-blur-xl rounded-2xl border border-white/10 p-4 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-bold text-white">{sec.heading}</h4>
              {sec.has_unconfirmed && (
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30">
                  Contains "To be confirmed"
                </span>
              )}
            </div>
            <textarea
              rows={Math.max(2, sec.body.split('\n').length)}
              value={sec.body}
              onChange={(e) => onUpdateSection(idx, e.target.value)}
              className="w-full text-xs sm:text-sm font-mono leading-relaxed text-slate-200 bg-[#0B1120]/80 border border-white/10 rounded-xl p-3 outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ShareModal({ project, onClose, onPreviewClient }) {
  const [copied, setCopied] = useState(false);
  const shareUrl = `https://scopecheck.app/c/${project.share_token}`;

  const handleCopy = () => {
    try { navigator.clipboard.writeText(shareUrl); } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0B1120] rounded-2xl border border-white/15 shadow-2xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white">Share with Client</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><Icons.X className="w-5 h-5" /></button>
        </div>
        <p className="text-sm text-slate-300 mb-4">
          Send this read-only link so your client can answer open questions directly without needing an account.
        </p>
        <div className="flex gap-2 mb-5">
          <input type="text" readOnly value={shareUrl} className="flex-1 px-3 py-2 text-xs font-mono bg-white/[0.05] border border-white/15 rounded-lg text-cyan-200" />
          <button onClick={handleCopy} className="px-3.5 py-2 text-xs font-semibold bg-white/15 text-white rounded-lg hover:bg-white/25 flex items-center gap-1">
            {copied ? <Icons.Check className="w-3.5 h-3.5 text-emerald-300" /> : <Icons.Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <button onClick={onPreviewClient} className="w-full py-2.5 text-sm font-bold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25">
          <Icons.ExternalLink className="w-4 h-4" />
          Preview Client Answer Page
        </button>
      </div>
    </div>
  );
}

function ClientAnswerPage({ project, user, onSubmitAnswer, onBack, onSignOut }) {
  return (
    <div>
      <header className="bg-[#060913]/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <BrandMark onClick={onBack} />
          <div className="flex items-center gap-3">
            {user?.accountType === 'client' && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-xs text-emerald-200">
                <span>Client: <strong>{user.name}</strong></span>
                <button onClick={onSignOut} className="hover:text-rose-300" title="Sign Out">
                  <Icons.LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            <button onClick={onBack} className="text-xs font-semibold text-cyan-300 hover:underline flex items-center gap-1">
              <Icons.ArrowLeft className="w-3.5 h-3.5" />
              {user?.accountType === 'client' ? 'Back to Home' : 'Return to Freelancer Workspace'}
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="mb-6">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">Client Clarification Form</span>
          <h1 className="font-editorial text-3xl font-semibold text-white mt-1">{project.title}</h1>
          <p className="text-sm text-slate-300 mt-1">
            Please answer these quick questions so we can finalize your project scope with zero guesswork.
          </p>
        </div>
        <QuestionsPanel questions={project.questions} requirements={project.requirements} onSubmitAnswer={onSubmitAnswer} />
      </main>
    </div>
  );
}

function ProjectWorkspacePage({ project, onBack, onConfirmManually, onSubmitAnswer, onUpdateSection, onApprove, onDownloadMarkdown, onOpenClientPreview }) {
  const [tab, setTab] = useState('requirements');
  const [filter, setFilter] = useState('all');
  const [selectedReqId, setSelectedReqId] = useState(null);
  const [showShare, setShowShare] = useState(false);

  const filteredReqs = filter === 'all' ? project.requirements : project.requirements.filter((r) => r.state === filter);

  return (
    <div>
      <header className="bg-[#060913]/80 backdrop-blur-xl border-b border-white/10 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 text-slate-300 hover:bg-white/10 rounded-lg" title="Back to Dashboard">
              <Icons.ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-white">{project.title}</h1>
                <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${project.analysis_mode === 'sample' ? 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30' : 'bg-amber-500/15 text-amber-300 border-amber-400/30'}`}>
                  {project.analysis_mode === 'sample' ? 'Sample result' : 'Limited mode'}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">{project.mode_note}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ClarityMeter score={project.clarity_score} />
            <button onClick={() => setShowShare(true)} className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-200 bg-white/10 border border-white/15 hover:bg-white/20 rounded-lg flex items-center gap-1.5">
              <Icons.Share2 className="w-4 h-4 text-cyan-300" />
              Share with Client
            </button>
            <button onClick={() => setTab('brief')} className="px-3.5 py-2 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 rounded-lg flex items-center gap-1.5 shadow-lg shadow-indigo-500/20">
              <Icons.ShieldCheck className="w-4 h-4" />
              Approve &amp; Export Brief
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-6 border-t border-white/10 overflow-x-auto">
          {[
            { id: 'requirements', label: `Requirements & Source (${project.requirements.length})`, Icon: Icons.ListChecks },
            { id: 'questions', label: `Questions (${project.questions.filter((q) => q.status !== 'answered').length} open)`, Icon: Icons.MessageSquare },
            { id: 'brief', label: 'Brief Editor', Icon: Icons.FileText },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`py-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${tab === t.id ? 'border-cyan-400 text-cyan-300' : 'border-transparent text-slate-400 hover:text-white'}`}
            >
              <t.Icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-7">
        {tab === 'requirements' && (
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5">
              <SourceTextViewer sourceText={project.source_text} requirements={project.requirements} selectedReqId={selectedReqId} onSelectReq={setSelectedReqId} />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap gap-2">
                {['all', 'confirmed', 'ambiguous', 'conflicting', 'missing', 'needs_confirmation'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${filter === f ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white border-transparent' : 'bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/10'}`}
                  >
                    {f === 'all' ? 'All states' : STATE_META[f].label}
                  </button>
                ))}
              </div>
              <div className="space-y-3">
                {filteredReqs.map((r) => (
                  <RequirementCard key={r.id} req={r} isSelected={selectedReqId === r.id} onSelect={setSelectedReqId} onConfirmManually={onConfirmManually} />
                ))}
              </div>
            </div>
          </div>
        )}
        {tab === 'questions' && <QuestionsPanel questions={project.questions} requirements={project.requirements} onSubmitAnswer={onSubmitAnswer} />}
        {tab === 'brief' && <BriefEditor project={project} onUpdateSection={onUpdateSection} onApprove={onApprove} onDownloadMarkdown={onDownloadMarkdown} />}
      </main>

      {showShare && <ShareModal project={project} onClose={() => setShowShare(false)} onPreviewClient={() => { setShowShare(false); onOpenClientPreview(); }} />}
    </div>
  );
}

export default function App() {
  const [view, setView] = useState('landing');
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState(() => [createSweetCrumbProject(), createPawsProject()]);
  const [activeProjectId, setActiveProjectId] = useState('sweet-crumb-demo');
  const [toast, setToast] = useState(null);

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0];

  const updateActiveProject = (updater) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== activeProjectId) return p;
        const next = updater(p);
        next.clarity_score = computeClarityScore(next.requirements);
        next.brief_sections = buildBriefSections(next);
        return next;
      })
    );
  };

  const handleConfirmManually = (reqId) => {
    updateActiveProject((p) => ({
      ...p,
      requirements: p.requirements.map((r) => (r.id === reqId ? { ...r, state: 'confirmed', resolved_note: 'Confirmed manually by freelancer' } : r)),
    }));
    notify('Requirement marked as Confirmed manually.');
  };

  const handleSubmitAnswer = (questionId, answer) => {
    const vague = isVagueAnswer(answer);
    updateActiveProject((p) => {
      const targetQ = p.questions.find((q) => q.id === questionId);
      if (!targetQ) return p;
      const canFollowup = vague && targetQ.followup_count < 1;

      const nextQuestions = p.questions.map((q) => {
        if (q.id !== questionId) return q;
        if (canFollowup) {
          return { ...q, status: 'followup', client_answer: answer, followup_count: 1, followup_question: "Could you add one sentence with concrete details (like a date, range, or specific choice) so we don't guess?" };
        }
        return { ...q, status: 'answered', client_answer: q.client_answer || answer, followup_answer: q.followup_count === 1 ? answer : q.followup_answer };
      });

      const nextRequirements = canFollowup
        ? p.requirements
        : p.requirements.map((r) => (r.id === targetQ.requirement_id ? { ...r, state: 'confirmed', client_answer: targetQ.client_answer ? `${targetQ.client_answer} — Follow-up: ${answer}` : answer } : r));

      return { ...p, questions: nextQuestions, requirements: nextRequirements };
    });
    if (vague) {
      notify('Vague answer detected — single follow-up question triggered.', 'warning');
    } else {
      notify('Answer saved and linked requirement updated.');
    }
  };

  const handleUpdateSection = (idx, body) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== activeProjectId) return p;
        const sections = [...p.brief_sections];
        sections[idx] = { ...sections[idx], body, has_unconfirmed: /to be confirmed/i.test(body) };
        return { ...p, brief_sections: sections };
      })
    );
  };

  const handleApprove = (name) => {
    setProjects((prev) =>
      prev.map((p) => (p.id !== activeProjectId ? p : { ...p, is_approved: true, approved_by: name, approved_at: new Date().toLocaleDateString() }))
    );
    notify(`Brief approved by ${name}. Ready to export!`);
  };

  const handleDownloadMarkdown = () => {
    if (!activeProject) return;
    const md = [
      `# ${activeProject.title}`,
      `*Clarity Score: ${activeProject.clarity_score}% | Status: ${activeProject.is_approved ? `Approved by ${activeProject.approved_by}` : 'Draft'}*`,
      '',
      ...activeProject.brief_sections.map((s) => `## ${s.heading}\n\n${s.body}\n`),
    ].join('\n');
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeProject.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-brief.md`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Markdown brief downloaded.');
  };

  const content = (() => {
    switch (view) {
      case 'auth':
        return (
          <AuthPage
            onBack={() => setView('landing')}
            onSignIn={(u) => {
              setUser(u);
              notify(`Signed in as ${u.name} (${u.accountType === 'client' ? 'Client' : 'Freelancer'}).`);
              if (u.accountType === 'client') {
                setActiveProjectId('sweet-crumb-demo');
                setView('client');
              } else {
                setView('dashboard');
              }
            }}
          />
        );
      case 'dashboard':
        return <DashboardPage projects={projects} user={user} onSignOut={() => { setUser(null); setView('landing'); notify('Signed out.'); }} onBackHome={() => setView('landing')} onNewProject={() => setView('new')} onOpenProject={(id) => { setActiveProjectId(id); setView('workspace'); }} />;
      case 'new':
        return <NewProjectPage onCancel={() => setView('dashboard')} onCreate={(proj) => { setProjects((prev) => [proj, ...prev]); setActiveProjectId(proj.id); setView('workspace'); notify(`Analyzed "${proj.title}".`); }} />;
      case 'workspace':
        return <ProjectWorkspacePage project={activeProject} onBack={() => setView('dashboard')} onConfirmManually={handleConfirmManually} onSubmitAnswer={handleSubmitAnswer} onUpdateSection={handleUpdateSection} onApprove={handleApprove} onDownloadMarkdown={handleDownloadMarkdown} onOpenClientPreview={() => setView('client')} />;
      case 'client':
        return (
          <ClientAnswerPage
            project={activeProject}
            user={user}
            onSubmitAnswer={handleSubmitAnswer}
            onSignOut={() => { setUser(null); setView('landing'); notify('Signed out.'); }}
            onBack={() => setView(user?.accountType === 'client' ? 'landing' : 'workspace')}
          />
        );
      default:
        return <LandingPage user={user} onOpenAuth={() => setView('auth')} onTryDemo={() => { setActiveProjectId('sweet-crumb-demo'); setView('workspace'); }} onNewProject={() => setView('new')} onDashboard={() => setView('dashboard')} />;
    }
  })();

  return (
    <AuroraBackground>
      {content}
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
    </AuroraBackground>
  );
}