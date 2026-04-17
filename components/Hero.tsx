import type { CSSProperties } from "react";

interface CardData {
  emoji: string;
  task: string;
  tasker: string;
  initial: string;
  avatarClass: string;
  rating: string;
  isCompleted: boolean;
  posStyle: CSSProperties;
  floatDuration: string;
  floatDelay: string;
  entryDelay: string;
}

const cards: CardData[] = [
  {
    emoji: "🔧",
    task: "Plumbing Repair",
    tasker: "Juan D.",
    initial: "J",
    avatarClass: "bg-orange-100 text-orange-600",
    rating: "4.9",
    isCompleted: true,
    posStyle: { top: 0, left: 0 },
    floatDuration: "4s",
    floatDelay: "-0.8s",
    entryDelay: "0.2s",
  },
  {
    emoji: "🧹",
    task: "House Cleaning",
    tasker: "Maria S.",
    initial: "M",
    avatarClass: "bg-purple-100 text-purple-600",
    rating: "5.0",
    isCompleted: false,
    posStyle: { top: "20px", right: 0 },
    floatDuration: "5s",
    floatDelay: "-2s",
    entryDelay: "0.5s",
  },
  {
    emoji: "📦",
    task: "Package Delivery",
    tasker: "Carlo R.",
    initial: "C",
    avatarClass: "bg-sky-100 text-sky-600",
    rating: "4.8",
    isCompleted: true,
    posStyle: { top: "160px", left: "calc(50% - 96px)" },
    floatDuration: "4.5s",
    floatDelay: "-1s",
    entryDelay: "0.8s",
  },
  {
    emoji: "🌿",
    task: "Garden Cleanup",
    tasker: "Ana L.",
    initial: "A",
    avatarClass: "bg-emerald-100 text-emerald-600",
    rating: "4.7",
    isCompleted: true,
    posStyle: { top: "300px", left: "10px" },
    floatDuration: "5.5s",
    floatDelay: "-3s",
    entryDelay: "1.1s",
  },
  {
    emoji: "💻",
    task: "Tech Support",
    tasker: "Rico M.",
    initial: "R",
    avatarClass: "bg-rose-100 text-rose-600",
    rating: "4.9",
    isCompleted: false,
    posStyle: { top: "285px", right: 0 },
    floatDuration: "4s",
    floatDelay: "-1.5s",
    entryDelay: "1.4s",
  },
];

function FloatingCard({ card }: { card: CardData }) {
  return (
    <div className="w-48 bg-white rounded-2xl border border-gray-100 shadow-lg p-3.5">
      {/* Header */}
      <div className="flex items-start gap-2.5 mb-3">
        <span className="text-2xl leading-none">{card.emoji}</span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-gray-900 leading-tight truncate">
            {card.task}
          </p>
          <div className="flex items-center gap-1 mt-0.5">
            <svg className="w-3 h-3 shrink-0" viewBox="0 0 24 24" fill="#FBBF24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span className="text-xs text-gray-400">{card.rating}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-1.5 min-w-0">
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${card.avatarClass}`}
          >
            {card.initial}
          </div>
          <span className="text-xs text-gray-500 truncate">{card.tasker}</span>
        </div>
        <span
          className={`text-xs px-2 py-0.5 rounded-full font-semibold shrink-0 ${
            card.isCompleted
              ? "bg-emerald-50 text-emerald-600"
              : "bg-blue-50 text-[#0072ca]"
          }`}
        >
          {card.isCompleted ? "✓ Done" : "● Active"}
        </span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-white pt-16">
      {/* Decorative blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[700px] w-[700px] rounded-full opacity-[0.07] blur-3xl"
        style={{ backgroundColor: "#0072ca" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full opacity-[0.07] blur-3xl"
        style={{ backgroundColor: "#0072ca" }}
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center px-6">
        <div className="grid w-full grid-cols-1 items-center gap-12 py-16 lg:grid-cols-2 lg:py-20">

          {/* ── Left: Text ── */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand-light px-4 py-1.5 text-sm font-medium text-brand">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />
              Coming Soon
            </div>

            {/* Headline */}
            <h1 className="mb-6 text-5xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-6xl">
              The Task Marketplace{" "}
              <span className="text-brand">Built for Filipinos</span>,{" "}
              by Filipinos
            </h1>

            {/* Subheadline */}
            <p className="mx-auto mb-10 max-w-lg text-lg leading-relaxed text-gray-500 lg:mx-0">
              Tasko is a homegrown Philippine platform. We connect you with verified local Taskers for
              safe payments, easy booking, and real results.
            </p>

            {/* CTAs */}
            <div
              id="early-access"
              className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <a
                href="#"
                className="w-full rounded-xl bg-brand px-8 py-4 text-base font-bold text-white transition-colors duration-200 hover:bg-brand-dark sm:w-auto"
                style={{ boxShadow: "0 10px 40px rgba(0,114,202,0.25)" }}
              >
                Get Early Access
              </a>
              <a
                href="#features"
                className="w-full rounded-xl border border-gray-200 px-8 py-4 text-base font-semibold text-gray-600 transition-colors duration-200 hover:border-brand hover:text-brand sm:w-auto"
              >
                Learn More ↓
              </a>
            </div>

            {/* Social proof */}
            <p className="mt-8 text-sm text-gray-400">
              Be among the first to experience Tasko · No credit card required
            </p>
          </div>

          {/* ── Right: Animated task cards ── */}
          <div className="hidden items-center justify-center lg:flex">
            <div className="relative h-[480px] w-[420px]">

              {/* Floating cards */}
              {cards.map((card) => (
                <div
                  key={card.task}
                  className="float-card"
                  style={{
                    position: "absolute",
                    ...card.posStyle,
                    "--float-duration": card.floatDuration,
                    "--float-delay": card.floatDelay,
                  } as CSSProperties}
                >
                  <div
                    className="slide-in"
                    style={{ "--entry-delay": card.entryDelay } as CSSProperties}
                  >
                    <FloatingCard card={card} />
                  </div>
                </div>
              ))}

              {/* Task Completed notification */}
              <div
                className="slide-in-slow absolute bottom-0 left-0 right-0 flex justify-center"
                style={{ "--entry-delay": "1.9s" } as CSSProperties}
              >
                <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white px-4 py-3 shadow-xl">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500">
                    <svg
                      className="h-4 w-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Task Completed!
                    </p>
                    <p className="text-xs text-gray-400">
                      Maria S. finished • House Cleaning
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
