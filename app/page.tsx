import Link from "next/link";
import {
  ArrowRight,
  Users,
  MessageCircle,
  ShieldCheck,
  Heart,
  School,
  Sparkles,
  PoundSterling,
  TreePine,
} from "lucide-react";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { PillarCard } from "@/components/PillarCard";
import { NotebookRule } from "@/components/NotebookRule";

export default function ParentHome() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-parchment">
        <div className="absolute inset-0 bg-clay-radial" aria-hidden />
        <div className="absolute inset-0 bg-parchment-grid opacity-60" aria-hidden />
        <div className="container-page relative pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip chip-clay">
              <Heart className="h-3.5 w-3.5" /> A new kind of home insurance
            </span>
            <span className="chip">For parents who care</span>
          </div>

          <h1 className="display-xl mt-7 max-w-4xl text-balance">
            Home is where your <span className="text-clay">kids</span> are.
            <br className="hidden md:block" />
            <span className="text-ink-soft"> So your insurance should care about </span>
            <span className="text-sage">their school</span>
            <span className="text-ink-soft">.</span>
          </h1>

          <p className="body-lg mt-7 max-w-2xl">
            Forever is home insurance built around your school&rsquo;s PTA.
            Every policy quietly funds the school. Zero forms, just WhatsApp.
            Help arrives before crisis, not after.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/demo" className="btn-primary">
              See how it works <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="#three-promises" className="btn-ghost">
              The Forever way
            </Link>
          </div>

          {/* Floating PTA counter cards */}
          <div className="mt-14 grid gap-4 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
            <div className="card flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage-light text-sage">
                <School className="h-5 w-5" strokeWidth={1.6} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
                  Westmoreland Primary PTA &middot; this term
                </p>
                <p className="display-sm mt-1">
                  &pound;4,820 <span className="text-ink-soft text-base font-normal">raised through Forever policies</span>
                </p>
                <p className="body-soft mt-1">
                  47 families covered &middot; new playground equipment funded
                </p>
              </div>
            </div>
            <div className="card">
              <p className="eyebrow">Zero forms</p>
              <p className="display-sm mt-1">90 secs</p>
              <p className="body-soft mt-1">to a quote on WhatsApp</p>
            </div>
            <div className="card">
              <p className="eyebrow eyebrow-sage">Help before crisis</p>
              <p className="display-sm mt-1">40%</p>
              <p className="body-soft mt-1">fewer storm claims when we warn parents early</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROMISE BAND, three pillars */}
      <Section tone="white" id="three-promises">
        <div className="container-page">
          <div className="max-w-3xl">
            <Eyebrow>The Forever way, three promises</Eyebrow>
            <h2 className="display-md mt-3 text-balance">
              We do home insurance differently because parents deserve
              an insurer that thinks like a parent.
            </h2>
            <p className="body-lg mt-5 text-ink-soft">
              No comparison-site bingo. No claim-form gauntlet.
              No silent renewals at twice the price.
            </p>
          </div>

          <div className="mt-10">
            <NotebookRule />
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <PillarCard
              icon={Users}
              eyebrow="Promise 01"
              title="Community over comparison"
              body="We grow through school communities, parent to parent, PTA to PTA. Not by paying £400 to a comparison site to win you, then clawing it back at renewal."
            />
            <PillarCard
              icon={MessageCircle}
              eyebrow="Promise 02"
              title="Never fill in a form"
              body="Quote, sign-up, claims, renewals: all on WhatsApp. Photos do the heavy lifting. A real person is one tap away. Insurance the way you actually live."
            />
            <PillarCard
              icon={ShieldCheck}
              eyebrow="Promise 03"
              title="Help before crisis"
              body="Storm coming. Holiday risk. Cold-weather pipes. We message early, fund your school when prevention works, and focus our care on the truly unexpected."
            />
          </div>
        </div>
      </Section>

      {/* FLYWHEEL, Forever together */}
      <Section tone="parchment">
        <div className="container-page grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16 items-center">
          <div>
            <Eyebrow tone="sage">Forever together</Eyebrow>
            <h2 className="display-md mt-3 text-balance">
              Working together to keep our homes safe and our schools
              well-funded, happy places where children discover the world.
            </h2>
            <div className="body-lg mt-6 space-y-5 text-ink-soft">
              <p>
                We partner with your PTA. Every policy you take out boosts the
                school. Storms, cold snaps, and holiday-risk weeks trigger
                <span className="text-sage font-semibold"> bonus PTA contributions </span>
                from us, because when our community works together,
                we avoid the avoidable claims that ruin a Tuesday.
              </p>
              <p>
                That frees us up to do the work that matters: showing up
                fast and warmly when something truly unexpected happens.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/demo" className="btn-primary">
                Walk the WhatsApp demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/business" className="btn-ghost">
                The business behind it
              </Link>
            </div>
          </div>
          <FlywheelGraphic />
        </div>
      </Section>

      {/* PTA LEADERBOARD MOCK */}
      <Section tone="linen">
        <div className="container-page">
          <div className="max-w-2xl">
            <Eyebrow tone="sage">The PTA leaderboard</Eyebrow>
            <h2 className="display-md mt-3 text-balance">
              Real money, in real schools, from policies you&rsquo;d take out anyway.
            </h2>
            <p className="body-lg mt-5 text-ink-soft">
              Each Forever policy contributes to the family&rsquo;s school PTA every month.
              It compounds quickly, and it&rsquo;s visible.
            </p>
          </div>
          <div className="mt-10 card max-w-3xl">
            <div className="flex items-center justify-between mb-5">
              <span className="eyebrow">Term-to-date &middot; demo data</span>
              <span className="chip chip-sage">
                <Sparkles className="h-3.5 w-3.5" /> Live
              </span>
            </div>
            <ul className="space-y-3">
              {[
                { rank: 1, name: "Westmoreland Primary", families: 47, raised: "4,820" },
                { rank: 2, name: "St Albans High", families: 38, raised: "3,910" },
                { rank: 3, name: "Roundwood Park", families: 31, raised: "3,205" },
                { rank: 4, name: "Wheathampstead C of E", families: 24, raised: "2,460" },
                { rank: 5, name: "Sir John Lawes", families: 19, raised: "1,975" },
              ].map((row) => (
                <li
                  key={row.name}
                  className="flex items-center justify-between gap-4 rounded-xl border border-ink/10 bg-white px-4 py-3"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-clay-light font-display text-clay-dark font-semibold text-sm">
                      {row.rank}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold truncate">{row.name}</p>
                      <p className="text-xs text-ink-soft">{row.families} families covered</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sage font-display text-xl font-semibold shrink-0">
                    <PoundSterling className="h-4 w-4" /> {row.raised}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* HELP BEFORE CRISIS */}
      <Section tone="white">
        <div className="container-page grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20 items-start">
          <div>
            <Eyebrow>Help before crisis</Eyebrow>
            <h2 className="display-md mt-3 text-balance">
              The best claim is the one that never happened.
            </h2>
            <p className="body-lg mt-5 text-ink-soft">
              We use weather data, seasonality, and the rhythms of family life
              to nudge before things go wrong. When prevention works,
              everyone wins, especially your school.
            </p>
          </div>
          <ul className="grid gap-4 md:grid-cols-2">
            {[
              {
                icon: TreePine,
                tone: "sage" as const,
                title: "Storm warnings",
                body: "We message you the night before. Secure bins, check gutters, move the trampoline. Your PTA gets a £20 boost when the postcode rides the storm out.",
              },
              {
                icon: ShieldCheck,
                tone: "clay" as const,
                title: "Holiday checklist",
                body: "Off to the lakes? A quick checklist on WhatsApp the day before. Lights on a timer. Stop-tap photo. Done.",
              },
              {
                icon: Sparkles,
                tone: "sage" as const,
                title: "Cold-snap nudge",
                body: "Sub-zero forecast incoming. We remind you to leave the heating on a timer and lag the loft pipe. Avoidable burst, avoided.",
              },
              {
                icon: Heart,
                tone: "clay" as const,
                title: "When the worst happens",
                body: "Truly unexpected? We&rsquo;re there. Same day. Real people, real cash, real fast. That&rsquo;s the promise we hold sacred.",
              },
            ].map((c) => (
              <li key={c.title} className="card card-hover">
                <div
                  className={
                    "flex h-10 w-10 items-center justify-center rounded-full " +
                    (c.tone === "sage" ? "bg-sage-light text-sage" : "bg-clay-light text-clay")
                  }
                >
                  <c.icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                </div>
                <h3 className="font-display text-xl font-semibold mt-4">{c.title}</h3>
                <p className="body-soft mt-2">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* CTA */}
      <Section tone="clay-light">
        <div className="container-narrow text-center">
          <Eyebrow>Forever together</Eyebrow>
          <h2 className="display-lg mt-3 text-balance">
            Insurance that funds your school. Forever.
          </h2>
          <p className="body-lg mt-5 mx-auto max-w-2xl text-ink-soft">
            Try the demo. See your school&rsquo;s PTA in the leaderboard.
            Or pass it on to another parent who&rsquo;d love this idea.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/demo" className="btn-primary">
              Try the WhatsApp demo <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/business" className="btn-ghost">
              How the business works
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}

/* ============================================================
   Flywheel diagram
   ============================================================ */
function FlywheelGraphic() {
  const steps = [
    "PTA shares",
    "Parent signs up",
    "School gets funded",
    "Kids do better",
    "Parents tell parents",
  ];
  const radius = 150;
  return (
    <div className="relative mx-auto h-[400px] w-[400px] md:h-[440px] md:w-[440px]">
      <div
        aria-hidden
        className="absolute inset-6 rounded-full border-2 border-dashed border-clay/30"
      />
      <div
        aria-hidden
        className="absolute inset-16 rounded-full border border-clay/10"
      />
      {/* Center */}
      <div className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-clay text-white text-center shadow-[0_8px_30px_-6px_rgba(193,97,58,0.5)]">
        <div>
          <div className="font-display text-2xl font-semibold leading-none">Forever</div>
          <div className="text-[0.625rem] uppercase tracking-[0.18em] mt-1 opacity-80">together</div>
        </div>
      </div>
      {steps.map((label, i) => {
        const angle = (i * 360) / steps.length;
        const rad = (angle - 90) * (Math.PI / 180);
        const x = Math.cos(rad) * radius;
        const y = Math.sin(rad) * radius;
        return (
          <div
            key={label}
            className="absolute left-1/2 top-1/2"
            style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}
          >
            <div className="flex flex-col items-center gap-1.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white border border-clay/20 font-display font-semibold text-clay shadow-sm">
                {i + 1}
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink whitespace-nowrap shadow-sm border border-ink/10">
                {label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
