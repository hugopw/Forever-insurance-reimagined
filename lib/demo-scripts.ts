export type ChatStep =
  | { kind: "in_text"; text: string; delay?: number }
  | { kind: "out_text"; text: string; delay?: number }
  | { kind: "in_typing"; durationMs: number }
  | { kind: "out_typing"; durationMs: number }
  | { kind: "image"; from: "in" | "out"; alt: string; gradient: string; caption?: string; delay?: number; tag?: string }
  | { kind: "voice_call"; durationMs: number; caption?: string }
  | { kind: "system"; text: string; delay?: number }
  | { kind: "cta"; text: string; primary: string; secondary?: string; delay?: number };

export interface DemoAct {
  id: "share" | "signup" | "claim" | "delight";
  number: number;
  title: string;
  blurb: string;
  contact: { name: string; subtitle: string; avatarBg: string; avatarLetter: string };
  perspective: "anna_outgoing" | "anna_chats_forever" | "anna_chats_friend";
  steps: ChatStep[];
  closing: string;
}

const SCRIPTS: DemoAct[] = [
  /* ============================================================
     ACT 1, SHARE
     Sarah (already on Forever) WhatsApps Anna (potential parent)
     ============================================================ */
  {
    id: "share",
    number: 1,
    title: "Share",
    blurb:
      "Sarah at Westmoreland Primary tells Anna about Forever in the school WhatsApp group. The whole acquisition channel, no comparison site, no Google Ads.",
    contact: {
      name: "Sarah · Westmoreland PTA",
      subtitle: "online",
      avatarBg: "#C1613A",
      avatarLetter: "S",
    },
    perspective: "anna_chats_friend",
    steps: [
      {
        kind: "in_text",
        text: "Hey Anna! Random, but you mentioned home insurance was up for renewal? 🏡",
        delay: 600,
      },
      { kind: "in_typing", durationMs: 1300 },
      {
        kind: "in_text",
        text: "There's a new one we've all moved to via the PTA. They're called Forever. Every policy gives back to the school 💚",
      },
      { kind: "in_typing", durationMs: 1100 },
      {
        kind: "in_text",
        text: "It's all WhatsApp. No forms. The kids' new playground is being paid for by it 😅",
      },
      { kind: "in_typing", durationMs: 900 },
      {
        kind: "in_text",
        text: "Try it? Takes 2 mins on WhatsApp 👇",
      },
      {
        kind: "in_text",
        text: "https://forever.fyi/start?pta=westmoreland",
      },
      { kind: "out_typing", durationMs: 1500 },
      {
        kind: "out_text",
        text: "OK actually that sounds amazing, give me a sec 🤞",
      },
      {
        kind: "system",
        text: "Anna taps the link…",
        delay: 1500,
      },
    ],
    closing:
      "One parent, one tap, one new policy, and a £20 contribution to Westmoreland Primary every month from now. No CAC. No lead-gen forms. No comparison-site bidding war.",
  },

  /* ============================================================
     ACT 2, SIGN-UP
     Anna chats with Forever bot via WhatsApp, photographs lounge
     ============================================================ */
  {
    id: "signup",
    number: 2,
    title: "Sign-up",
    blurb:
      "90 seconds. One photo. The contents catalog gets built automatically, every item a future claim needs to recognise.",
    contact: {
      name: "Forever",
      subtitle: "Westmoreland PTA · typically replies instantly",
      avatarBg: "#C1613A",
      avatarLetter: "F",
    },
    perspective: "anna_chats_forever",
    steps: [
      {
        kind: "in_text",
        text: "Hey Anna 👋 Sarah said you might pop by. Welcome from Westmoreland Primary 💚",
        delay: 500,
      },
      { kind: "in_typing", durationMs: 1100 },
      {
        kind: "in_text",
        text: "Quick one before we sort cover, could you snap a photo of your living room? Doesn't need to be tidy, promise.",
      },
      { kind: "out_typing", durationMs: 1600 },
      {
        kind: "image",
        from: "out",
        alt: "Anna's living room, sofa, LG TV, Sonos soundbar, wood floor",
        gradient: "linear-gradient(135deg,#8B6F4F 0%,#C9A57A 50%,#5C7A62 100%)",
        caption: "lounge.jpg",
        tag: "📷 Living room",
      },
      { kind: "in_typing", durationMs: 2000 },
      {
        kind: "in_text",
        text: "Lovely room. Tell me if I missed anything:",
      },
      {
        kind: "in_text",
        text: "• LG OLED 55\" (≈ £1,099)\n• Sonos Beam soundbar (≈ £499)\n• Leather 3-seater (≈ £1,400)\n• Engineered oak floor",
      },
      { kind: "out_typing", durationMs: 1600 },
      {
        kind: "out_text",
        text: "Bang on. There's a MacBook on the shelf too, left side.",
      },
      { kind: "in_typing", durationMs: 1100 },
      {
        kind: "in_text",
        text: "Got it ✅ MacBook Air 13\" added (≈ £999). I'll keep the catalog updated as you add things.",
      },
      { kind: "in_typing", durationMs: 1400 },
      {
        kind: "in_text",
        text: "Two quick ones:\n1) Postcode?\n2) Bedrooms?",
      },
      { kind: "out_typing", durationMs: 1300 },
      { kind: "out_text", text: "AL5 2NX, 3 beds" },
      { kind: "in_typing", durationMs: 1500 },
      {
        kind: "in_text",
        text: "Done. £42/month, £8 of that goes to Westmoreland PTA every month, on us.",
      },
      {
        kind: "in_text",
        text: "First storm warning + cold-snap nudge already set up. Fancy starting cover from Friday?",
      },
      { kind: "out_typing", durationMs: 1100 },
      { kind: "out_text", text: "Yes please ✅" },
      { kind: "in_typing", durationMs: 1100 },
      {
        kind: "in_text",
        text: "Sorted 🎉 Welcome to Forever, Anna. £8 has already been added to Westmoreland's pot. They're £4,820 up this term so far.",
      },
      {
        kind: "system",
        text: "Sign-up complete in 1m 47s · 0 forms",
        delay: 1500,
      },
    ],
    closing:
      "That photo is the moat. Every contents item is now catalogued, valued, and tied to a position in the home. Future claims become recognition tasks, not arguments.",
  },

  /* ============================================================
     ACT 3, CLAIM
     Anna files a smashed-TV claim. Bot recognises it from catalog.
     Voice fraud check. Cash + replacement TV in 4 minutes.
     ============================================================ */
  {
    id: "claim",
    number: 3,
    title: "Claim",
    blurb:
      "Smashed TV. From first message to cash transferred + replacement scheduled in under 4 minutes. The contents catalog does fraud detection. The voice call does the rest.",
    contact: {
      name: "Forever",
      subtitle: "online",
      avatarBg: "#C1613A",
      avatarLetter: "F",
    },
    perspective: "anna_chats_forever",
    steps: [
      { kind: "out_typing", durationMs: 900 },
      {
        kind: "out_text",
        text: "Hi 😩 just smashed our TV. Kids were playing.",
        delay: 200,
      },
      { kind: "in_typing", durationMs: 1300 },
      {
        kind: "in_text",
        text: "Oh no, sorry to hear it Anna. Quick check first, is this the LG OLED in the lounge?",
      },
      {
        kind: "image",
        from: "in",
        alt: "Catalog photo of Anna's lounge with LG OLED TV highlighted",
        gradient: "linear-gradient(135deg,#8B6F4F 0%,#C9A57A 50%,#5C7A62 100%)",
        caption: "from your contents catalog",
        tag: "📂 Catalog match",
      },
      { kind: "out_typing", durationMs: 900 },
      { kind: "out_text", text: "Yes that's it" },
      { kind: "in_typing", durationMs: 1100 },
      {
        kind: "in_text",
        text: "Got it. Could you send me a photo of the damage?",
      },
      { kind: "out_typing", durationMs: 1500 },
      {
        kind: "image",
        from: "out",
        alt: "Smashed TV screen, cracked glass spider pattern",
        gradient: "linear-gradient(135deg,#1a1a1a 0%,#2a2a2a 30%,#444 60%,#1a1a1a 100%)",
        caption: "damage.jpg",
        tag: "📷 Damaged TV",
      },
      { kind: "in_typing", durationMs: 1700 },
      {
        kind: "in_text",
        text: "Confirmed, same TV, screen cracked. When did this happen?",
      },
      { kind: "out_typing", durationMs: 1300 },
      { kind: "out_text", text: "About 20 mins ago. The kids were playing with a Nerf gun 🙃" },
      { kind: "in_typing", durationMs: 1300 },
      {
        kind: "in_text",
        text: "Right. Quick 30-second voice check to confirm a couple of details, calling now, that ok?",
      },
      { kind: "out_text", text: "yep go ahead" },
      {
        kind: "voice_call",
        durationMs: 4500,
        caption:
          "Voice fraud-detection call · 3 verification questions · cleared in 28 seconds",
      },
      { kind: "in_typing", durationMs: 1400 },
      {
        kind: "in_text",
        text: "All cleared, thanks Anna ✅",
      },
      {
        kind: "in_text",
        text: "I've just transferred £1,099 to your bank, should land in 30 seconds. And John Lewis can deliver an LG OLED 55\" tomorrow between 10am–12pm. £999, you keep £100 for the hassle. Want me to book it?",
      },
      {
        kind: "cta",
        text: "Order LG OLED 55\" · delivery tomorrow 10–12am",
        primary: "Yes, book it",
        secondary: "I'll find my own",
        delay: 1200,
      },
      { kind: "in_typing", durationMs: 1100 },
      {
        kind: "in_text",
        text: "Booked 🎉 Tracking link landing on WhatsApp in a sec. Anything else?",
      },
      { kind: "out_typing", durationMs: 1100 },
      { kind: "out_text", text: "No that's amazing thank you 🙏" },
      {
        kind: "system",
        text: "Claim closed · 3m 48s end-to-end · £0 contractor markup · 0 forms",
        delay: 1200,
      },
    ],
    closing:
      "No TCP. No estimator. No assessor visit. The contents catalog matched the claim photo. Voice fraud detection took 28 seconds. Cash + replacement before the kids had cleaned up the popcorn.",
  },

  /* ============================================================
     ACT 4, DELIGHT (the flywheel)
     ============================================================ */
  {
    id: "delight",
    number: 4,
    title: "Delight",
    blurb:
      "The customer-acquisition channel is the customer. Anna messages a friend at another school. The flywheel ticks one more turn.",
    contact: {
      name: "Priya · St Albans High",
      subtitle: "online",
      avatarBg: "#5C7A62",
      avatarLetter: "P",
    },
    perspective: "anna_chats_friend",
    steps: [
      { kind: "out_typing", durationMs: 1100 },
      {
        kind: "out_text",
        text: "Priya, you HAVE to look at this insurance thing the parents are using here 😭",
        delay: 400,
      },
      { kind: "out_typing", durationMs: 1100 },
      {
        kind: "out_text",
        text: "TV got smashed by the kids. I had cash AND a delivery date in 4 mins. On WhatsApp.",
      },
      { kind: "out_typing", durationMs: 1300 },
      {
        kind: "out_text",
        text: "AND every policy funds the PTA, would be huge for St Albans High",
      },
      { kind: "out_text", text: "https://forever.fyi/start?pta=st-albans-high" },
      { kind: "in_typing", durationMs: 1500 },
      { kind: "in_text", text: "Wait what 😳 sending this to Mark." },
      { kind: "in_typing", durationMs: 1300 },
      { kind: "in_text", text: "And to the year-7 group chat 🚀" },
      {
        kind: "system",
        text: "St Albans High PTA → joined the leaderboard · +1 family · £8/month inbound",
        delay: 1400,
      },
    ],
    closing:
      "This is what the comparison sites can't compete with. A parent with a great story shares the link in the school group chat, and a new PTA enters the leaderboard. The flywheel runs on the policyholder's own enthusiasm.",
  },
];

export default SCRIPTS;
