import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { DemoController } from "@/components/DemoController";

export default function DemoPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-clay-radial" aria-hidden />
        <div className="container-page relative pt-14 pb-8 md:pt-20 md:pb-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip chip-clay">Live walkthrough</span>
            <span className="chip">No real WhatsApp · scripted demo</span>
          </div>
          <h1 className="display-lg mt-6 max-w-3xl text-balance">
            Watch one parent share Forever, and another claim a smashed TV, in 4 acts.
          </h1>
          <p className="body-lg mt-5 max-w-2xl text-ink-soft">
            Tap an act to play it on the phone. The whole customer experience
            (sign-up, claim, fraud check, replacement, referral) lives inside WhatsApp.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <DemoController />
      </section>

      <Section tone="linen">
        <div className="container-narrow text-center">
          <Eyebrow>Want the full pitch?</Eyebrow>
          <h2 className="display-md mt-3 text-balance">
            See the 60% COR thesis behind the customer experience.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/business" className="btn-primary">
              Read the investor view <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/" className="btn-ghost">
              Back to the parent story
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
