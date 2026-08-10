import { useState, useEffect } from "react";
import {
  ArrowRight, X, Menu, Star, CheckCircle, ChevronDown,
  Calendar, Users, BarChart3, Zap, Shield, Globe,
  Smartphone, Trophy, Clock, TrendingUp,
  Play, Check, Mail, Lock, User,
  DollarSign, Building2,
} from "lucide-react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";

// ─── Data ─────────────────────────────────────────────────────────────────────

const HERO_IMG = "https://images.unsplash.com/photo-1722087642932-9b070e9a066e?w=1400&h=900&fit=crop&auto=format";
const COURT_IMG_1 = "https://images.unsplash.com/photo-1595220427358-8cf2ce3d7f89?w=600&h=400&fit=crop&auto=format";
const COURT_IMG_2 = "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&h=400&fit=crop&auto=format";
const COURT_IMG_3 = "https://images.unsplash.com/photo-1626926938421-90124a4b83fa?w=600&h=400&fit=crop&auto=format";

const CHART_DATA = [
  { m: "Feb", v: 51 }, { m: "Mar", v: 47 }, { m: "Apr", v: 62 },
  { m: "May", v: 74 }, { m: "Jun", v: 81 }, { m: "Jul", v: 76 },
];

const TICKER_ITEMS = [
  "🏸 ABC Badminton Club", "⚡ Champion Sports Hub", "🏆 Elite Badminton Center",
  "🎯 FitZone Complex", "🏟️ National Stadium", "💳 300+ Partner Venues",
  "🏸 ABC Badminton Club", "⚡ Champion Sports Hub", "🏆 Elite Badminton Center",
  "🎯 FitZone Complex", "🏟️ National Stadium", "💳 300+ Partner Venues",
];

const PLAYER_FEATURES = [
  { icon: <Calendar size={20} />, color: "text-primary bg-primary/10", title: "Instant Court Booking", desc: "Real-time slot availability. Book in 30 seconds, get SMS confirmation instantly." },
  { icon: <Users size={20} />, color: "text-accent bg-accent/10", title: "Join ก๊วน Groups", desc: "Find players at your level. Join or create community sessions and fill every slot." },
  { icon: <Clock size={20} />, color: "text-orange-400 bg-orange-400/10", title: "Buffet Packages", desc: "Pay once, play for hours. Rotate courts freely in unlimited session windows." },
  { icon: <Trophy size={20} />, color: "text-yellow-400 bg-yellow-400/10", title: "ELO Rankings", desc: "Earn points from matches. Climb the leaderboard and unlock member perks." },
];

const OWNER_FEATURES = [
  { icon: <BarChart3 size={20} />, color: "text-primary bg-primary/10", title: "Revenue Dashboard", desc: "Real-time revenue, occupancy rates, and peak-hour analytics across all courts." },
  { icon: <Building2 size={20} />, color: "text-accent bg-accent/10", title: "Court Management", desc: "Set prices, hours, and status per court. Toggle maintenance mode in one click." },
  { icon: <Zap size={20} />, color: "text-blue-400 bg-blue-400/10", title: "POS & Walk-ins", desc: "Sell drinks, equipment, and walk-in slots. Cash, QR, and card payments." },
  { icon: <Globe size={20} />, color: "text-purple-400 bg-purple-400/10", title: "White-Label Site", desc: "Your brand, your subdomain. Full customisation without touching any code." },
];

const TESTIMONIALS = [
  { name: "Somchai Wattana", role: "Owner, Champion Sports Hub (5 courts)", avatar: "SW", quote: "Revenue up 42% in three months. The occupancy heatmap alone paid for the subscription. Managing 5 courts now takes less than 10 minutes a day.", rating: 5 },
  { name: "Priya Mahidol", role: "Competitive Player, Bangkok", avatar: "PM", quote: "I book while commuting on the BTS. Slot picker is instant, no phone calls, no LINE chats. Found three regular doubles partners through ก๊วน.", rating: 5 },
  { name: "Kevin Tanaka", role: "Owner, FitZone Sports Complex", avatar: "KT", quote: "No-shows dropped 60% after enabling SMS reminders. The white-label site looks completely custom — my players had no idea it was powered by a third party.", rating: 5 },
];

const FAQS = [
  { q: "Is BadmintonHub Pro free to start?", a: "Yes — Starter plan is free forever for one venue with up to 4 courts. No credit card needed. Upgrade when your courts are full." },
  { q: "Can I use my own domain name?", a: "Yes. Point your domain CNAME record to badmintonhub.com and your white-label site goes live at www.yourclub.com within 24 hours." },
  { q: "How do players pay for bookings?", a: "PromptPay QR, credit / debit card, and all major Thai e-wallets. Funds settle to your bank account within 1–2 business days." },
  { q: "Does it work for multiple venues?", a: "Pro plan supports up to 3 venues and unlimited courts. Enterprise is unlimited. All venues share one dashboard with per-venue filtering." },
  { q: "What happens to my data if I cancel?", a: "You keep full access to export your data (CSV / Excel) for 90 days after cancellation. We never hold data hostage." },
  { q: "Is there a mobile app for players?", a: "Players use your white-label progressive web app — it installs on iOS and Android home screens without going through an app store." },
];

const PLANS = [
  {
    name: "Starter", monthly: 0, annual: 0, highlight: false,
    desc: "Perfect for a single venue just getting started.",
    cta: "Start for Free",
    features: ["1 Venue · Up to 4 Courts", "Online Court Booking", "QR PromptPay", "Player App (White-label)", "Email Support"],
    missing: ["Advanced Analytics", "POS Module", "Groups & Buffet", "Custom Domain"],
  },
  {
    name: "Pro", monthly: 2990, annual: 2490, highlight: true,
    desc: "For growing venues that need the full toolkit.",
    cta: "Start 14-Day Trial",
    features: ["Up to 3 Venues · Unlimited Courts", "Advanced Analytics + Reports", "POS Module (Cash, QR, Card)", "Groups & Buffet Sessions", "Custom Domain + Branding", "5 Staff Accounts", "Priority Support (2h SLA)"],
    missing: [],
  },
  {
    name: "Enterprise", monthly: null, annual: null, highlight: false,
    desc: "Custom for chains, franchises & federations.",
    cta: "Contact Sales",
    features: ["Unlimited Venues & Courts", "Dedicated Account Manager", "99.9% SLA + Status Page", "Full API + Webhooks", "White-label Option", "Custom Integrations", "SSO / SAML Login"],
    missing: [],
  },
];

// ─── Logo SVG ──────────────────────────────────────────────────────────────────

function LogoIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="2.5" fill="#07101F" />
      <path d="M12 9.5C12 9.5 7.5 5 3 7.5M12 9.5C12 9.5 16.5 5 21 7.5M12 14.5C12 14.5 7.5 19 3 16.5M12 14.5C12 14.5 16.5 19 21 16.5" stroke="#07101F" strokeWidth="1.8" strokeLinecap="round" />
      <ellipse cx="12" cy="12" rx="9.5" ry="9.5" stroke="#07101F" strokeWidth="1.5" />
    </svg>
  );
}

// ─── Auth Modal ───────────────────────────────────────────────────────────────

function AuthModal({ mode, setMode, onClose }: { mode: "login" | "signup"; setMode: (m: "login" | "signup") => void; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-lg">
      <div className="bg-card border border-border rounded-3xl w-full max-w-md p-8 shadow-2xl shadow-black/40 relative">
        <button onClick={onClose} className="absolute top-5 right-5 p-2 rounded-xl hover:bg-secondary text-muted-foreground transition-all">
          <X size={18} />
        </button>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
            <LogoIcon size={20} />
          </div>
          <div>
            <h2 className="font-['Poppins',sans-serif] font-black text-xl leading-none">
              {mode === "login" ? "Welcome back" : "Get started free"}
            </h2>
            <p className="text-muted-foreground text-xs mt-0.5">BadmintonHub Pro</p>
          </div>
        </div>
        <div className="flex gap-1 bg-secondary rounded-xl p-1 mb-6">
          {(["signup", "login"] as const).map((m) => (
            <button key={m} onClick={() => setMode(m)} className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${mode === m ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
              {m === "signup" ? "Create Account" : "Sign In"}
            </button>
          ))}
        </div>
        <div className="space-y-2.5 mb-5">
          {[
            { label: "Continue with Google", bg: "G", color: "text-red-400" },
            { label: "Continue with LINE", bg: "L", color: "text-green-400" },
            { label: "Continue with Apple", bg: "A", color: "text-foreground" },
          ].map((s) => (
            <button key={s.label} onClick={onClose} className="w-full flex items-center gap-3 px-4 py-3 bg-secondary border border-border rounded-xl text-sm font-medium hover:border-primary/20 active:scale-[0.99] transition-all">
              <span className={`w-6 h-6 rounded-full bg-card flex items-center justify-center text-[10px] font-black flex-shrink-0 ${s.color}`}>{s.bg}</span>
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 h-px bg-border" />
          <span className="text-muted-foreground text-xs">or</span>
          <div className="flex-1 h-px bg-border" />
        </div>
        <div className="space-y-3 mb-5">
          {mode === "signup" && (
            <div className="relative">
              <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input type="text" placeholder="Full name" className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-xl text-sm placeholder-muted-foreground focus:outline-none focus:border-primary/40 transition-all" />
            </div>
          )}
          <div className="relative">
            <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input type="email" placeholder="Email address" className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-xl text-sm placeholder-muted-foreground focus:outline-none focus:border-primary/40 transition-all" />
          </div>
          <div className="relative">
            <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input type="password" placeholder="Password" className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-xl text-sm placeholder-muted-foreground focus:outline-none focus:border-primary/40 transition-all" />
          </div>
        </div>
        <button onClick={onClose} className="w-full py-3.5 bg-primary text-background font-black rounded-xl hover:bg-primary/90 active:scale-[0.99] transition-all text-sm mb-4">
          {mode === "signup" ? "Create Free Account →" : "Sign In →"}
        </button>
        {mode === "signup" && (
          <p className="text-center text-muted-foreground text-xs">
            By signing up you agree to our{" "}
            <span className="text-primary font-medium cursor-pointer">Terms</span> and{" "}
            <span className="text-primary font-medium cursor-pointer">Privacy Policy</span>.
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Hero App Mockup ──────────────────────────────────────────────────────────

function AppMockup() {
  return (
    <div className="relative w-full flex items-end justify-center gap-6 select-none pointer-events-none" style={{ minHeight: 420 }}>
      {/* Phone */}
      <div className="relative z-20 mb-10">
        <div className="w-44 rounded-[30px] border-[5px] border-foreground/10 overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.6)] bg-[#07101F]">
          <div className="h-6 bg-[#0C1829] flex items-center justify-center">
            <div className="w-12 h-1.5 bg-[#07101F] rounded-full" />
          </div>
          <div className="bg-[#0C1829] px-3 py-2 flex items-center justify-between border-b border-white/5">
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded-md bg-[#D4F53C]" />
              <div className="w-12 h-1.5 rounded bg-[#D4F53C]/40" />
            </div>
            <div className="w-10 h-4 rounded-full bg-[#D4F53C]" />
          </div>
          <div className="bg-[#07101F] px-3 py-3">
            <div className="w-20 h-3 rounded bg-[#D4F53C] mb-1.5" />
            <div className="w-14 h-2 rounded bg-white/20 mb-3" />
            <div className="w-full h-7 rounded-xl bg-[#D4F53C] mb-3" />
            {[["Court 1", "#3B82F6"], ["Court 3", "#00D98A"]].map(([name, col]) => (
              <div key={name} className="flex items-center gap-2 bg-[#0C1829] rounded-xl px-2 py-2 mb-1.5">
                <div className="w-8 h-8 rounded-lg flex-shrink-0" style={{ background: col + "25" }} />
                <div className="flex-1 min-w-0">
                  <div className="w-10 h-1.5 rounded mb-1" style={{ background: col + "80" }} />
                  <div className="w-7 h-1 rounded bg-white/20" />
                </div>
                <div className="w-8 h-1.5 rounded" style={{ background: col }} />
              </div>
            ))}
            <div className="flex gap-1 mt-2.5">
              {["07:00", "10:00", "17:00"].map((t, i) => (
                <div key={t} className={`flex-1 py-1.5 rounded-lg text-center text-[8px] font-bold ${i === 1 ? "bg-[#D4F53C] text-[#07101F]" : "bg-[#162340] text-white/50"}`}>{t}</div>
              ))}
            </div>
          </div>
          <div className="bg-[#0C1829] border-t border-white/5 flex py-2">
            {[["🏠", "Home"], ["📅", "Book"], ["👥", "Groups"], ["☕", "Buffet"]].map(([e, l]) => (
              <div key={l} className="flex-1 flex flex-col items-center gap-0.5">
                <span className="text-[10px]">{e}</span>
                <span className="text-[6px] text-white/30">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dashboard browser */}
      <div className="w-[285px] rounded-2xl border border-white/10 overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.45)] bg-[#0C1829] z-10">
        <div className="bg-[#07101F] px-3 py-2 flex items-center gap-2 border-b border-white/5">
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-[#f04060]" />
            <div className="w-2 h-2 rounded-full bg-[#F59E0B]" />
            <div className="w-2 h-2 rounded-full bg-[#00D98A]" />
          </div>
          <div className="flex-1 bg-[#162340] rounded-md px-2 py-0.5 mx-1">
            <div className="w-24 h-1.5 rounded bg-white/15 mx-auto" />
          </div>
        </div>
        <div className="flex">
          <div className="w-11 bg-[#07101F] border-r border-white/5 py-3 flex flex-col items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-[#D4F53C] flex items-center justify-center text-[9px] font-black text-[#07101F]">B</div>
            {["#D4F53C", "#5D7AA8", "#5D7AA8", "#5D7AA8", "#5D7AA8"].map((c, i) => (
              <div key={i} className="w-5 h-1.5 rounded" style={{ background: i === 0 ? c : c + "40" }} />
            ))}
          </div>
          <div className="flex-1 p-2.5">
            <div className="grid grid-cols-2 gap-1.5 mb-2">
              {[["฿76k", "#D4F53C"], ["153", "#00D98A"], ["350", "#3B82F6"], ["76%", "#FB923C"]].map(([val, col]) => (
                <div key={val} className="bg-[#07101F] rounded-lg p-1.5">
                  <div className="w-3.5 h-3.5 rounded-md mb-1" style={{ background: col + "20" }} />
                  <div className="font-['Poppins',sans-serif] font-black text-[9px]" style={{ color: col }}>{val}</div>
                </div>
              ))}
            </div>
            <div className="bg-[#07101F] rounded-lg p-2 mb-2">
              <div className="w-10 h-1.5 rounded bg-white/20 mb-1" />
              <ResponsiveContainer width="100%" height={34}>
                <AreaChart data={CHART_DATA} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
                  <defs>
                    <linearGradient id="mg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4F53C" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#D4F53C" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="v" stroke="#D4F53C" strokeWidth={1.5} fill="url(#mg)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            {[["Court 1", 85, "#D4F53C"], ["Court 2", 91, "#D4F53C"], ["Court 3", 72, "#00D98A"]].map(([name, pct, col]) => (
              <div key={String(name)} className="flex items-center gap-1.5 mb-1">
                <div className="w-8 text-[7px] text-white/40 flex-shrink-0">{name}</div>
                <div className="flex-1 h-1 bg-[#162340] rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, background: col }} />
                </div>
                <div className="w-5 text-[7px]" style={{ color: col }}>{pct}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating chips */}
      <div className="absolute top-4 left-0 bg-card border border-border rounded-2xl px-3 py-2 shadow-xl z-30" style={{ animation: "chipFloat 3s ease-in-out infinite" }}>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
            <CheckCircle size={12} className="text-accent" />
          </div>
          <div>
            <p className="text-[10px] font-bold">Booking Confirmed</p>
            <p className="text-[9px] text-muted-foreground">#B3014 · Court 3 · 19:00</p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-14 right-0 bg-card border border-border rounded-2xl px-3 py-2 shadow-xl z-30" style={{ animation: "chipFloat 3s ease-in-out 0.8s infinite" }}>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
            <TrendingUp size={12} className="text-primary" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-primary">+42% Revenue</p>
            <p className="text-[9px] text-muted-foreground">vs last month</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes chipFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes ticker {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [audience, setAudience] = useState<"players" | "owners">("players");
  const [pricingAnnual, setPricingAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const openLogin = () => { setAuthMode("login"); setShowAuth(true); setMobileMenu(false); };
  const openSignup = () => { setAuthMode("signup"); setShowAuth(true); setMobileMenu(false); };

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
      {showAuth && <AuthModal mode={authMode} setMode={setAuthMode} onClose={() => setShowAuth(false)} />}

      {/* NAVBAR */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/90 backdrop-blur-xl border-b border-border shadow-lg shadow-black/20" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
              <LogoIcon size={18} />
            </div>
            <span className="font-['Poppins',sans-serif] font-black text-lg leading-none">
              Badminton<span className="text-primary">Hub</span>
              <span className="text-muted-foreground text-xs font-normal ml-1 align-middle">PRO</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {["Platform", "Features", "Pricing", "Customers"].map((l) => (
              <button key={l} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary/60 transition-all">{l}</button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button onClick={openLogin} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Log In</button>
            <button onClick={openSignup} className="flex items-center gap-1.5 px-5 py-2.5 bg-primary text-background text-sm font-black rounded-xl hover:bg-primary/90 active:scale-[0.98] transition-all">
              Start Free <ArrowRight size={14} />
            </button>
          </div>

          <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden p-2 rounded-xl hover:bg-secondary text-muted-foreground transition-all">
            {mobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenu && (
          <div className="md:hidden bg-card border-b border-border px-4 py-4 space-y-1">
            {["Platform", "Features", "Pricing", "Customers"].map((l) => (
              <button key={l} className="w-full text-left px-4 py-3 rounded-xl text-sm text-muted-foreground hover:bg-secondary transition-all">{l}</button>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <button onClick={openLogin} className="w-full py-3 bg-secondary border border-border rounded-xl text-sm font-medium">Log In</button>
              <button onClick={openSignup} className="w-full py-3 bg-primary text-background rounded-xl text-sm font-black">Start Free &rarr;</button>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="" className="w-full h-full object-cover opacity-15 object-right" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(212,245,60,1) 1px,transparent 1px),linear-gradient(90deg,rgba(212,245,60,1) 1px,transparent 1px)", backgroundSize: "56px 56px" }} />
        <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/10 border border-primary/25 rounded-full mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span className="text-primary text-xs font-bold tracking-widest uppercase">Thailand&apos;s #1 Badminton SaaS</span>
              </div>
              <h1 className="font-['Poppins',sans-serif] font-black text-5xl sm:text-6xl xl:text-7xl leading-[0.92] tracking-tight mb-6">
                The smarter way<br />to run<br />
                <span className="text-primary">badminton.</span>
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-lg mb-8">
                BadmintonHub Pro connects court owners and players — real-time booking,
                community groups, buffet sessions, POS, and white-label websites.
                All in one subscription.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <button onClick={openSignup} className="flex items-center justify-center gap-2 px-7 py-4 bg-primary text-background font-black rounded-2xl hover:bg-primary/90 active:scale-[0.98] transition-all">
                  Start for Free <ArrowRight size={18} />
                </button>
                <button className="flex items-center justify-center gap-2 px-7 py-4 bg-card border border-border rounded-2xl font-medium hover:bg-secondary transition-all group">
                  <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center group-hover:bg-primary/25 transition-all">
                    <Play size={12} className="text-primary ml-0.5" />
                  </div>
                  Watch Demo
                </button>
              </div>
              <div className="flex flex-wrap gap-8 pt-6 border-t border-border">
                {[["5,200+", "Courts listed"], ["120K+", "Active players"], ["300+", "Partner venues"], ["99.9%", "Uptime SLA"]].map(([val, label]) => (
                  <div key={val}>
                    <p className="font-['Poppins',sans-serif] font-black text-2xl text-primary leading-none">{val}</p>
                    <p className="text-muted-foreground text-xs mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block">
              <AppMockup />
            </div>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="border-y border-border bg-card/50 overflow-hidden py-3 select-none">
        <div className="flex whitespace-nowrap" style={{ animation: "ticker 35s linear infinite" }}>
          {TICKER_ITEMS.map((item, i) => (
            <span key={i} className="text-muted-foreground text-sm font-medium px-8 border-r border-border/40">{item}</span>
          ))}
        </div>
      </div>

      {/* AUDIENCE FEATURES */}
      <section className="py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary text-xs font-bold tracking-widest uppercase">Built for everyone</span>
          <h2 className="font-['Poppins',sans-serif] font-black text-4xl sm:text-5xl mt-3 mb-4">One platform, two superpowers</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">Whether you&apos;re picking up a racket or managing a facility, we have you covered.</p>
        </div>
        <div className="flex justify-center mb-10">
          <div className="flex gap-1 bg-card border border-border rounded-2xl p-1.5">
            {(["players", "owners"] as const).map((a) => (
              <button key={a} onClick={() => setAudience(a)} className={`px-7 py-3 rounded-xl text-sm font-bold transition-all ${audience === a ? "bg-primary text-background" : "text-muted-foreground hover:text-foreground"}`}>
                {a === "players" ? "🏸 For Players" : "🏢 For Court Owners"}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {(audience === "players" ? PLAYER_FEATURES : OWNER_FEATURES).map((f, i) => (
            <div key={i} className="bg-card border border-border rounded-2xl p-6 hover:border-primary/20 hover:-translate-y-1 transition-all duration-200">
              <div className={`w-12 h-12 rounded-2xl ${f.color} flex items-center justify-center mb-5`}>{f.icon}</div>
              <h3 className="font-['Poppins',sans-serif] font-bold text-base mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PHOTO + FEATURE STRIP */}
      <section className="py-20 bg-card/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-96 lg:h-[480px]">
              <div className="absolute top-0 left-0 w-3/5 h-3/5 rounded-3xl overflow-hidden shadow-2xl">
                <img src={COURT_IMG_1} alt="Indoor badminton court" className="w-full h-full object-cover" />
              </div>
              <div className="absolute top-10 right-0 w-2/5 h-2/5 rounded-2xl overflow-hidden shadow-xl">
                <img src={COURT_IMG_2} alt="Player in action" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 left-8 right-0 h-2/5 rounded-2xl overflow-hidden shadow-xl">
                <img src={COURT_IMG_3} alt="Badminton hall" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-8 left-4 bg-card/95 backdrop-blur-sm border border-border rounded-2xl px-4 py-3 shadow-xl">
                <p className="text-xs text-muted-foreground">Avg revenue boost</p>
                <p className="font-['Poppins',sans-serif] font-black text-2xl text-primary">+42%</p>
                <p className="text-xs text-muted-foreground">after going live on BadmintonHub</p>
              </div>
            </div>
            <div>
              <span className="text-primary text-xs font-bold tracking-widest uppercase">Platform Overview</span>
              <h2 className="font-['Poppins',sans-serif] font-black text-4xl sm:text-5xl mt-3 mb-5 leading-tight">
                Everything a court needs.<br />
                <span className="text-muted-foreground font-normal">Nothing it doesn&apos;t.</span>
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed mb-8">
                Stop juggling LINE messages, Google Sheets, and manual payments.
                BadmintonHub Pro replaces all of it — from booking to analytics to payouts.
              </p>
              <div className="space-y-4">
                {[
                  { icon: <Calendar size={16} />, label: "Real-time availability calendar", col: "text-primary bg-primary/10" },
                  { icon: <DollarSign size={16} />, label: "Automated payments & invoicing", col: "text-accent bg-accent/10" },
                  { icon: <Smartphone size={16} />, label: "White-label mobile web app for your players", col: "text-blue-400 bg-blue-400/10" },
                  { icon: <BarChart3 size={16} />, label: "Revenue & occupancy analytics dashboard", col: "text-orange-400 bg-orange-400/10" },
                  { icon: <Users size={16} />, label: "ก๊วน community & buffet session management", col: "text-purple-400 bg-purple-400/10" },
                ].map((f) => (
                  <div key={f.label} className="flex items-center gap-3.5">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${f.col}`}>{f.icon}</div>
                    <span className="text-sm font-medium">{f.label}</span>
                  </div>
                ))}
              </div>
              <button onClick={openSignup} className="mt-8 flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all">
                See all features <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary text-xs font-bold tracking-widest uppercase">Quick Setup</span>
          <h2 className="font-['Poppins',sans-serif] font-black text-4xl sm:text-5xl mt-3">Up and running in one day</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
          <div className="hidden md:block absolute top-10 left-[33%] right-[33%] h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          {[
            { num: "01", icon: <Building2 size={24} />, title: "Create your venue", desc: "Add your courts, set prices and hours, upload photos. Takes about 10 minutes.", cls: "text-primary border-primary/20 bg-primary/5" },
            { num: "02", icon: <Globe size={24} />, title: "Go live instantly", desc: "Your white-label site is live. Share the link with your players — no app store needed.", cls: "text-accent border-accent/20 bg-accent/5" },
            { num: "03", icon: <TrendingUp size={24} />, title: "Watch it grow", desc: "Players book, pay, and leave reviews. You see revenue and analytics in real time.", cls: "text-orange-400 border-orange-400/20 bg-orange-400/5" },
          ].map((s) => (
            <div key={s.num} className="text-center relative">
              <div className={`w-20 h-20 rounded-3xl border-2 ${s.cls} flex items-center justify-center mx-auto mb-6`}>
                {s.icon}
              </div>
              <p className="font-['Poppins',sans-serif] font-black text-xs text-muted-foreground/40 mb-1">{s.num}</p>
              <h3 className="font-['Poppins',sans-serif] font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-card/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-primary text-xs font-bold tracking-widest uppercase">Real Results</span>
            <h2 className="font-['Poppins',sans-serif] font-black text-4xl sm:text-5xl mt-3">Courts love us. So do players.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-card border border-border rounded-2xl p-6 hover:border-primary/10 hover:-translate-y-0.5 transition-all">
                <div className="flex gap-0.5 mb-5">
                  {Array(t.rating).fill(0).map((_, i) => <Star key={i} size={14} className="text-primary fill-primary" />)}
                </div>
                <p className="text-foreground text-sm leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-sm font-black text-primary flex-shrink-0">{t.avatar}</div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-muted-foreground text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary text-xs font-bold tracking-widest uppercase">Pricing</span>
          <h2 className="font-['Poppins',sans-serif] font-black text-4xl sm:text-5xl mt-3 mb-4">Simple, transparent pricing</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-8">No setup fees. Cancel anytime. Start free — upgrade when your courts fill up.</p>
          <div className="inline-flex items-center p-1.5 bg-card border border-border rounded-full">
            <button onClick={() => setPricingAnnual(false)} className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${!pricingAnnual ? "bg-primary text-background" : "text-muted-foreground hover:text-foreground"}`}>Monthly</button>
            <button onClick={() => setPricingAnnual(true)} className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${pricingAnnual ? "bg-primary text-background" : "text-muted-foreground hover:text-foreground"}`}>
              Annual
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${pricingAnnual ? "bg-background/20" : "bg-accent/20 text-accent"}`}>-17%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {PLANS.map((plan) => (
            <div key={plan.name} className={`relative bg-card rounded-3xl p-7 border-2 ${plan.highlight ? "border-primary shadow-[0_0_60px_rgba(212,245,60,0.08)]" : "border-border"}`}>
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 bg-primary text-background text-xs font-black rounded-full uppercase tracking-wide whitespace-nowrap">
                  Most Popular
                </div>
              )}
              <h3 className="font-['Poppins',sans-serif] font-bold text-lg mb-1">{plan.name}</h3>
              <p className="text-muted-foreground text-xs mb-5">{plan.desc}</p>
              <div className="mb-6">
                {plan.monthly !== null ? (
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-['Poppins',sans-serif] font-black text-4xl">
                      {(pricingAnnual ? plan.annual! : plan.monthly) === 0 ? "Free" : `฿${(pricingAnnual ? plan.annual! : plan.monthly).toLocaleString()}`}
                    </span>
                    {plan.monthly > 0 && <span className="text-muted-foreground text-sm">/mo</span>}
                  </div>
                ) : (
                  <span className="font-['Poppins',sans-serif] font-black text-4xl">Custom</span>
                )}
              </div>
              <button onClick={openSignup} className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all mb-6 ${plan.highlight ? "bg-primary text-background hover:bg-primary/90" : "bg-secondary border border-border hover:bg-secondary/70"}`}>
                {plan.cta}
              </button>
              <ul className="space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check size={14} className={`flex-shrink-0 mt-0.5 ${plan.highlight ? "text-primary" : "text-accent"}`} />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
                {plan.missing.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm opacity-40">
                    <X size={14} className="flex-shrink-0 mt-0.5 text-muted-foreground" />
                    <span className="text-muted-foreground line-through">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-8 mt-14 pt-10 border-t border-border">
          {[
            [<Shield size={15} />, "SOC 2 Compliant"],
            [<Zap size={15} />, "99.9% Uptime SLA"],
            [<Users size={15} />, "120k+ Active Users"],
            [<Trophy size={15} />, "Thailand Tech Award 2025"],
            [<CheckCircle size={15} />, "14-Day Free Trial"],
          ].map(([icon, text]) => (
            <div key={String(text)} className="flex items-center gap-2 text-muted-foreground text-sm">
              <span className="text-primary">{icon}</span>{text}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-card/25">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="text-primary text-xs font-bold tracking-widest uppercase">FAQ</span>
            <h2 className="font-['Poppins',sans-serif] font-black text-4xl mt-3">Common questions</h2>
          </div>
          <div className="space-y-2">
            {FAQS.map((faq, i) => (
              <div key={i} className={`bg-card border rounded-2xl overflow-hidden transition-all ${openFaq === i ? "border-primary/20" : "border-border"}`}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between px-6 py-5 text-left gap-4">
                  <span className="font-semibold text-sm">{faq.q}</span>
                  <ChevronDown size={18} className={`text-muted-foreground flex-shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-180 text-primary" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 border-t border-border">
                    <p className="text-muted-foreground text-sm leading-relaxed pt-4">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-card border border-primary/15 p-12 sm:p-20 text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-accent/5 blur-3xl pointer-events-none" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/10 border border-primary/25 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-primary text-xs font-bold tracking-widest uppercase">Free to start &mdash; no credit card</span>
            </div>
            <h2 className="font-['Poppins',sans-serif] font-black text-4xl sm:text-5xl lg:text-6xl mb-4 leading-tight">
              Ready to transform<br />
              <span className="text-primary">your badminton business?</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10">
              Join 300+ venues across Thailand. Your white-label site goes live today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={openSignup} className="flex items-center justify-center gap-2 px-9 py-4 bg-primary text-background font-black rounded-2xl hover:bg-primary/90 transition-all">
                Create Free Account <ArrowRight size={18} />
              </button>
              <button className="flex items-center justify-center gap-2 px-9 py-4 bg-secondary border border-border rounded-2xl font-medium hover:bg-secondary/70 transition-all">
                <Play size={14} className="text-primary" /> See a live demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-card/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
            <div className="col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                  <LogoIcon size={18} />
                </div>
                <span className="font-['Poppins',sans-serif] font-black text-lg">
                  Badminton<span className="text-primary">Hub</span> Pro
                </span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-5">
                The all-in-one platform for badminton court owners and players in Thailand and Southeast Asia.
              </p>
              <div className="flex items-center gap-2 bg-secondary border border-border rounded-xl px-4 py-2 w-fit">
                <CheckCircle size={13} className="text-accent" />
                <span className="text-xs font-semibold text-accent">All systems operational</span>
              </div>
            </div>
            {[
              { heading: "Product", links: ["Platform Overview", "For Court Owners", "For Players", "Pricing", "Changelog"] },
              { heading: "Company", links: ["About Us", "Blog", "Careers", "Press Kit", "Contact"] },
              { heading: "Resources", links: ["Documentation", "API Reference", "Help Center", "Community", "Status Page"] },
            ].map((col) => (
              <div key={col.heading}>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">{col.heading}</p>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l}><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
            <p className="text-muted-foreground text-xs">&copy; 2026 BadmintonHub Pro Co., Ltd. Bangkok, Thailand &mdash; All rights reserved.</p>
            <div className="flex items-center gap-5">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
                <a key={l} href="#" className="text-muted-foreground text-xs hover:text-foreground transition-colors">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
