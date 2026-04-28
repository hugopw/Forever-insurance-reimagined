import Link from "next/link";
import {
  ArrowRight,
  TrendingDown,
  Users,
  Brain,
  Database,
  School,
  Sparkles,
  Phone,
  Camera,
  Zap,
  AlertTriangle,
  Heart,
} from "lucide-react";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { StatTile } from "@/components/StatTile";

export default function BusinessView() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-biz-depth">
        <div className="absolute inset-0 bg-lime-radial" aria-hidden />
        <div className="container-page relative pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip chip-lime">For insurers &amp; investors</span>
            <span className="chip chip-dark">December 2025</span>
            <span className="chip chip-dark">AI Optimist</span>
          </div>

          <h1 className="display-xl mt-7 max-w-5xl text-balance text-biz-ink">
            Home insurance, <span className="text-biz-lime">reimagined</span>.
          </h1>

          <p className="body-lg mt-6 max-w-3xl text-biz-ink-soft">
            AI-native home insurance built around school communities. We target a
            <span className="text-biz-lime font-semibold"> 60% combined operating ratio </span>
            in a market that lost money for three years running, while making
            customers love us, refer us, and stay with us.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/demo" className="btn-lime">
              See the customer experience <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="#thesis" className="btn-dark-ghost">
              The 60% COR thesis
            </Link>
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <Section tone="depth">
        <div className="container-page">
          <div className="max-w-3xl">
            <Eyebrow tone="lime">The problem</Eyebrow>
            <h2 className="display-md mt-3 text-balance text-biz-ink">
              UK home insurance is broken on both sides.
            </h2>
            <p className="body-lg mt-5 text-biz-ink-soft">
              The traditional model has lost insurers billions over three years
              and lost the trust of homeowners at the same time. There&rsquo;s a
              gap big enough to drive a category through.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <StatTile variant="dark" emphasis="lime" meta="COR 2022" value="122%" label="Lost 22p on every £1" />
            <StatTile variant="dark" emphasis="lavender" meta="COR 2023" value="118%" label="Lost 18p on every £1" />
            <StatTile variant="dark" emphasis="lime" meta="COR 2024" value="108%" label="Lost 8p on every £1" />
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-5">
            {[
              { v: "-21", l: "Net trust score (only 21% trust insurers)" },
              { v: "50%", l: "Doubt their insurer will pay out" },
              { v: "3 in 10", l: "Home claims rejected (2023)" },
              { v: "59%", l: "Find claiming daunting" },
              { v: "10yr", l: "High in buildings complaints" },
            ].map((s) => (
              <div key={s.l} className="card-dark text-center">
                <div className="font-display text-3xl font-semibold text-biz-lavender">{s.v}</div>
                <p className="text-xs text-biz-ink-soft mt-2 leading-snug">{s.l}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-biz-ink-soft mt-4">
            Sources: EY UK Home Insurance Market Analysis 2024, YouGov Consumer Trust 2024, FCA Claims Data 2023.
          </p>
        </div>
      </Section>

      {/* WHY NOW */}
      <Section tone="surface">
        <div className="container-page grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
          <div>
            <Eyebrow tone="lime">Why now</Eyebrow>
            <h2 className="display-md mt-3 text-balance text-biz-ink">
              The cost of <em>doing</em> is collapsing to zero.
            </h2>
            <p className="body-lg mt-6 text-biz-ink-soft">
              Processing claims, underwriting policies, answering queries,
              generating documentation. AI does it all for pennies.
              When &ldquo;doing&rdquo; is free, the question becomes:
              what is left to compete on?
            </p>
            <div className="card-dark mt-8 border-l-4 border-l-biz-lime">
              <p className="font-display text-2xl text-biz-ink leading-snug">
                If <em>doing</em> is worthless, what becomes priceless?
              </p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { eyebrow: "Not efficiency", title: "Meaningful human connection" },
              { eyebrow: "Not scale", title: "Holding risk wisely" },
              { eyebrow: "Not process", title: "Purpose" },
              { eyebrow: "Not market share", title: "Proprietary data" },
            ].map((p, i) => (
              <div
                key={p.title}
                className="card-dark flex items-start gap-4 border-l-4"
                style={{
                  borderLeftColor: i % 2 === 0 ? "var(--color-biz-lime)" : "var(--color-biz-lavender)",
                }}
              >
                <span className="font-display text-2xl font-semibold text-biz-ink-soft min-w-10">
                  0{i + 1}
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-biz-ink-soft">
                    {p.eyebrow}
                  </p>
                  <p className="font-display text-xl text-biz-ink mt-1">{p.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* OUR POSITIONING */}
      <Section tone="depth">
        <div className="container-page">
          <div className="max-w-3xl">
            <Eyebrow tone="lime">Our positioning</Eyebrow>
            <h2 className="display-md mt-3 text-balance text-biz-ink">
              Forever is built for the new economy.
            </h2>
            <p className="body-lg mt-5 text-biz-ink-soft">
              We win on the four things that AI cannot commoditise.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {[
              {
                color: "lime",
                eyebrow: "Meaningful human connection",
                icon: Heart,
                title: "An AI homeowner agent, not a call centre.",
                body: "Proactive, personal, 24/7. Manages your home like a trusted friend. Traditional cost: £150-300 per claim. Ours: £15-30 with better outcomes.",
              },
              {
                color: "lavender",
                eyebrow: "Holding risk wisely",
                icon: Users,
                title: "School families are a natural risk filter.",
                body: "Houses (not flats). Suburban locations. Newer builds. Invested homeowners. Admiral makes £34m profit on risk selection alone. We do it by design through our segment.",
              },
              {
                color: "lime",
                eyebrow: "Purpose",
                icon: School,
                title: "Every policy funds education.",
                body: "PTA receives a contribution every month. Children get AI-readiness learning. Loyalty through shared purpose, not switching costs.",
              },
              {
                color: "lavender",
                eyebrow: "Proprietary data",
                icon: Database,
                title: "School community data + home health insights.",
                body: "Prevention signals no incumbent has. Pricing advantage compounds with every policy. 93% of water damage is preventable. We see it coming, they don&rsquo;t.",
              },
            ].map((p) => {
              const Icon = p.icon;
              return (
                <article
                  key={p.eyebrow}
                  className="card-dark border-l-4"
                  style={{
                    borderLeftColor:
                      p.color === "lime" ? "var(--color-biz-lime)" : "var(--color-biz-lavender)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-full"
                      style={{
                        backgroundColor:
                          p.color === "lime"
                            ? "rgba(184,240,66,0.15)"
                            : "rgba(196,168,240,0.15)",
                        color:
                          p.color === "lime"
                            ? "var(--color-biz-lime)"
                            : "var(--color-biz-lavender)",
                      }}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                    <p
                      className="text-xs font-semibold uppercase tracking-[0.14em]"
                      style={{
                        color:
                          p.color === "lime"
                            ? "var(--color-biz-lime)"
                            : "var(--color-biz-lavender)",
                      }}
                    >
                      {p.eyebrow}
                    </p>
                  </div>
                  <h3 className="font-display text-xl text-biz-ink mt-4 leading-snug">{p.title}</h3>
                  <p className="text-sm text-biz-ink-soft mt-3">{p.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </Section>

      {/* THESIS, 118 → 60 */}
      <Section tone="surface" id="thesis">
        <div className="container-page">
          <div className="max-w-3xl">
            <Eyebrow tone="lime">The thesis</Eyebrow>
            <h2 className="display-md mt-3 text-balance text-biz-ink">
              118% &rarr; <span className="text-biz-lime">60% COR</span>.
              Built four ways.
            </h2>
            <p className="body-lg mt-5 text-biz-ink-soft">
              Each lever is real and proven somewhere. We&rsquo;re the first to
              stack all four into a single AI-native operator.
            </p>
          </div>

          <div className="mt-10 grid gap-3">
            <CorBar label="Industry starting point" value={118} tone="alert" labelRight="Starting point" />
            <CorBar label="Risk selection" value={-15} tone="lavender" labelRight="Families, suburbs, newer homes" />
            <CorBar label="Prevention tech" value={-22} tone="lavender" labelRight="AI agent + sensors + alerts" />
            <CorBar label="AI-native ops" value={-11} tone="lime" labelRight="10% cost base vs legacy" />
            <CorBar label="Cash claims, no TCP" value={-10} tone="lime" labelRight="No claims leakage" />
            <CorBar label="Forever target" value={60} tone="lime-bold" labelRight="Where we land" />
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="card-dark text-center">
              <p className="text-xs uppercase tracking-[0.14em] text-biz-ink-soft">Risk selection</p>
              <p className="font-display text-2xl text-biz-ink mt-2">£34m</p>
              <p className="text-xs text-biz-ink-soft mt-1">Admiral&rsquo;s annual profit from segmentation alone</p>
            </div>
            <div className="card-dark text-center">
              <p className="text-xs uppercase tracking-[0.14em] text-biz-ink-soft">Prevention</p>
              <p className="font-display text-2xl text-biz-ink mt-2">93%</p>
              <p className="text-xs text-biz-ink-soft mt-1">of water damage is preventable</p>
            </div>
            <div className="card-dark text-center">
              <p className="text-xs uppercase tracking-[0.14em] text-biz-ink-soft">AI-native ops</p>
              <p className="font-display text-2xl text-biz-ink mt-2">30%</p>
              <p className="text-xs text-biz-ink-soft mt-1">Lemonade&rsquo;s expense ratio, we target lower</p>
            </div>
          </div>
        </div>
      </Section>

      {/* COST BASE */}
      <Section tone="depth">
        <div className="container-page">
          <div className="max-w-3xl">
            <Eyebrow tone="lime">Cost advantage</Eyebrow>
            <h2 className="display-md mt-3 text-balance text-biz-ink">
              Our cost base is 10% of traditional.
            </h2>
            <p className="body-lg mt-5 text-biz-ink-soft">
              Not AI bolted onto legacy. Built from scratch for automation,
              with a customer experience that&rsquo;s actually pleasant.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Zap,
                eyebrow: "No TCP",
                title: "Cash, not contractors.",
                body: "We pay cash. Customer chooses their own tradesperson. No third-party contractor markup. No TCP management overhead. No claims leakage.",
              },
              {
                icon: Brain,
                eyebrow: "AI homeowner agent",
                title: "24/7 like a friend.",
                body: "Handles queries, claims, project management, and prevention. Better service at a fraction of the cost. The agent gets smarter with every policy.",
              },
              {
                icon: Sparkles,
                eyebrow: "AI-native OS",
                title: "Built from scratch.",
                body: "No legacy platform tax. 90% cost reduction vs incumbents. Decisions in seconds, not weeks.",
              },
            ].map((p) => {
              const Icon = p.icon;
              return (
                <article key={p.eyebrow} className="card-dark">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-biz-lime/15 text-biz-lime">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <p className="text-xs uppercase tracking-[0.14em] text-biz-lime mt-5">{p.eyebrow}</p>
                  <h3 className="font-display text-xl text-biz-ink mt-2 leading-snug">{p.title}</h3>
                  <p className="text-sm text-biz-ink-soft mt-3">{p.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </Section>

      {/* PREVENTION */}
      <Section tone="surface">
        <div className="container-page grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <Eyebrow tone="lime">Loss ratio</Eyebrow>
            <h2 className="display-md mt-3 text-balance text-biz-ink">
              Reducing claims through selection <span className="text-biz-lime">+</span> prevention.
            </h2>
            <ul className="mt-7 space-y-2.5">
              {[
                ["Houses (not flats)", "↓ pipe leaks"],
                ["Suburban locations", "↓ theft claims"],
                ["Newer builds (catchment)", "↓ subsidence"],
                ["Invested homeowners", "↓ negligence"],
              ].map(([lhs, rhs]) => (
                <li
                  key={lhs}
                  className="flex items-center justify-between gap-4 rounded-xl border border-biz-border bg-biz-depth/40 px-4 py-3"
                >
                  <span className="text-biz-ink">{lhs}</span>
                  <span className="text-biz-lime font-semibold">{rhs}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            {[
              {
                title: "Weather alerts",
                metric: "40% reduction in weather claims",
                body: "AI agent texts before storms: \"Secure bins, check gutters, move trampoline.\"",
              },
              {
                title: "Leak detection",
                metric: "93% of water damage preventable",
                body: "Partner sensors with auto shut-off. Resideo customers see 4× lower average claim cost.",
              },
              {
                title: "Annual home health check",
                metric: "Catches issues before claims",
                body: "AI-guided video assessment via WhatsApp. 90 seconds. Three photos. One conversation.",
              },
            ].map((p) => (
              <div key={p.title} className="card-dark border-l-4 border-l-biz-lime">
                <p className="font-display text-xl text-biz-ink">{p.title}</p>
                <p className="text-biz-lime text-sm font-semibold mt-1">{p.metric}</p>
                <p className="text-sm text-biz-ink-soft mt-2">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* BUSINESS MODEL */}
      <Section tone="depth">
        <div className="container-page">
          <div className="max-w-3xl">
            <Eyebrow tone="lime">Go to market</Eyebrow>
            <h2 className="display-md mt-3 text-balance text-biz-ink">
              The flywheel runs on PTAs, not paid acquisition.
            </h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-[1fr_1.1fr_1fr]">
            {/* Left col */}
            <div className="space-y-3">
              <BizBlock label="Customer segment" emphasis="lavender">
                <p className="font-display text-lg text-biz-ink">Families near outstanding schools</p>
                <p className="text-sm text-biz-ink-soft mt-1">
                  Primary + secondary. Commuter belt. Invested in community.
                </p>
              </BizBlock>
              <BizBlock label="Channels" emphasis="lime">
                <p className="font-display text-lg text-biz-ink">Referral-first.</p>
                <p className="text-sm text-biz-ink-soft mt-1">
                  No comparison sites. No £400 CAC. PTA leaderboard gamifies acquisition.
                </p>
              </BizBlock>
              <BizBlock label="Value proposition" emphasis="lavender">
                <p className="text-sm text-biz-ink-soft">
                  Insurance that supports your school. No forms. No renewal hassle.
                  Instant cash payouts. AI agent that manages your home.
                </p>
              </BizBlock>
            </div>

            {/* Center, flywheel */}
            <div className="card-dark text-center flex flex-col items-center justify-center min-h-[340px] border-biz-lime/40">
              <p className="text-xs uppercase tracking-[0.14em] text-biz-lime">The flywheel</p>
              <ol className="mt-5 space-y-2 text-biz-ink">
                <li>PTA promotes &rarr; Families join</li>
                <li className="text-biz-ink-soft">&darr;</li>
                <li>School gets funded</li>
                <li className="text-biz-ink-soft">&darr;</li>
                <li>Kids get AI education</li>
                <li className="text-biz-ink-soft">&darr;</li>
                <li>More parents refer</li>
              </ol>
              <p className="mt-5 inline-block rounded-full bg-biz-lime/15 px-4 py-1.5 text-xs font-semibold text-biz-lime">
                PTA leaderboard gamifies acquisition
              </p>
            </div>

            {/* Right col */}
            <div className="space-y-3">
              <BizBlock label="Revenue model" emphasis="lime">
                <p className="font-display text-lg text-biz-ink">MGA commission</p>
                <p className="text-sm text-biz-ink-soft mt-1">
                  Managing General Agent with capacity partners.
                  Volume-based commission growth.
                </p>
              </BizBlock>
              <BizBlock label="Purpose contribution" emphasis="lavender">
                <p className="text-sm text-biz-ink-soft">
                  Every policy funds the school PTA + AI-readiness education.
                  Creates an unbreakable loyalty loop.
                </p>
              </BizBlock>
              <BizBlock label="Key activities" emphasis="lime">
                <ul className="text-sm text-biz-ink-soft space-y-1">
                  <li>&middot; AI-native platform development</li>
                  <li>&middot; PTA relationship management</li>
                  <li>&middot; Insurer capacity partnerships</li>
                  <li>&middot; AI pricing engine refinement</li>
                </ul>
              </BizBlock>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section tone="surface">
        <div className="container-narrow text-center">
          <Eyebrow tone="lime">The opportunity</Eyebrow>
          <h2 className="display-lg mt-3 text-balance text-biz-ink">
            Broken market. <span className="text-biz-lime">AI-native economics.</span>{" "}
            Purpose-driven flywheel.
          </h2>
          <p className="body-lg mt-5 mx-auto max-w-2xl text-biz-ink-soft">
            See the customer experience that makes this all real -
            walk through the WhatsApp demo on a phone.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/demo" className="btn-lime">
              Walk the demo <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/" className="btn-dark-ghost">
              Back to the parent story
            </Link>
          </div>
          <p className="mt-12 text-xs text-biz-ink-soft">
            Contact: hugo@aioptimist.org &middot; Forever is a concept by AI Optimist (December 2025)
          </p>
        </div>
      </Section>
    </>
  );
}

/* Sub-components */

function BizBlock({
  label,
  emphasis,
  children,
}: {
  label: string;
  emphasis: "lime" | "lavender";
  children: React.ReactNode;
}) {
  return (
    <div className="card-dark">
      <p
        className="text-xs font-semibold uppercase tracking-[0.14em]"
        style={{
          color:
            emphasis === "lime"
              ? "var(--color-biz-lime)"
              : "var(--color-biz-lavender)",
        }}
      >
        {label}
      </p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function CorBar({
  label,
  value,
  tone,
  labelRight,
}: {
  label: string;
  value: number;
  tone: "alert" | "lavender" | "lime" | "lime-bold";
  labelRight: string;
}) {
  // Bar widths use the absolute value relative to a 122 max baseline
  const width = Math.min(100, Math.abs(value) / 122 * 100);
  const positive = value > 0;
  const fill =
    tone === "alert"
      ? "rgba(240,160,64,0.30)"
      : tone === "lavender"
      ? "rgba(196,168,240,0.30)"
      : tone === "lime-bold"
      ? "rgba(184,240,66,0.55)"
      : "rgba(184,240,66,0.30)";
  const strokeColor =
    tone === "alert"
      ? "var(--color-biz-alert)"
      : tone === "lavender"
      ? "var(--color-biz-lavender)"
      : "var(--color-biz-lime)";

  return (
    <div
      className="rounded-xl border border-biz-border bg-biz-depth/60 overflow-hidden relative"
    >
      <div
        aria-hidden
        className="absolute inset-y-0 left-0"
        style={{ width: `${width}%`, background: fill }}
      />
      <div className="relative flex items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-3">
          <span
            className="font-display font-bold text-lg"
            style={{ color: strokeColor }}
          >
            {positive ? "" : ""}
            {value > 0 ? `${value}%` : `${value}%`}
          </span>
          <span className="text-biz-ink font-medium">{label}</span>
        </div>
        <span className="text-xs text-biz-ink-soft text-right hidden sm:inline">{labelRight}</span>
      </div>
    </div>
  );
}
