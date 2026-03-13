import { Clapperboard, Facebook, Instagram, Youtube, Twitter } from "lucide-react";

export default function Footer() {
  const EXPLORE = ["Home", "Movies", "Favorites"];

  return (
    <footer style={{ background: "#0a0c16", borderTop: "1px solid var(--border-subtle)" }}>
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #0ea5e9, #6366f1)" }}>
                <Clapperboard className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-base" style={{
                letterSpacing: "0.08em",
                background: "linear-gradient(135deg, #f0f4ff, #38bdf8)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>FILM STUDIO DB</span>
            </div>
            <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-muted)" }}>
              Keep track of what you've watched and what you want to watch next. Your personal movie diary.
            </p>
            <div className="flex items-center gap-2.5">
              {[Facebook, Instagram, Youtube, Twitter].map((Icon, i) => (
                <button key={i} className="w-8 h-8 rounded-full flex items-center justify-center border transition-all"
                  style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "#0ea5e9";
                    (e.currentTarget as HTMLElement).style.color = "#fff";
                    (e.currentTarget as HTMLElement).style.borderColor = "#0ea5e9";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "var(--bg-surface)";
                    (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
                  }}>
                  <Icon className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <p className="font-bold text-base mb-5" style={{ color: "var(--text-primary)" }}>Explore</p>
            <div className="flex flex-col gap-2.5">
              {EXPLORE.map((item) => (
                <a key={item} href={item === "Home" ? "/" : "/" + item.toLowerCase()} className="text-sm flex items-center gap-1.5 transition-colors"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#38bdf8"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}>
                  <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "#38bdf8" }} />
                  {item}
                </a>
              ))}
            </div>
          </div>


          {/* Download App */}
          <div>
            <p className="font-bold text-base mb-5" style={{ color: "var(--text-primary)" }}>Download App</p>
            <p className="text-sm mb-5 leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Never forget a movie again. Grab our mobile app to access your favorite films anytime, anywhere.
              </p>
            <div className="flex flex-col gap-2.5">
              {/* Google Play */}
              <button className="flex items-center gap-3 px-4 py-2.5 rounded-lg border transition-all"
                style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)", color: "var(--text-primary)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#38bdf8"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)"; }}>
                <span className="text-2xl">▶</span>
                <div className="text-left">
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>Get it on</p>
                  <p className="text-sm font-semibold">Google Play</p>
                </div>
              </button>
              {/* App Store */}
              <button className="flex items-center gap-3 px-4 py-2.5 rounded-lg border transition-all"
                style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)", color: "var(--text-primary)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#38bdf8"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)"; }}>
                <span className="text-2xl">🍎</span>
                <div className="text-left">
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>Download on the</p>
                  <p className="text-sm font-semibold">App Store</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ background: "#060810", borderTop: "1px solid var(--border-subtle)" }}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-4">
          <p className="text-center text-xs" style={{ color: "var(--text-muted)" }}>
            Copyright 2026 Film Studio DB · All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}