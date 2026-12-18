export type TradeId = "roofing" | "tree" | "landscaping" | "hvac";

export const TRADES: { id: TradeId; label: string }[] = [
  { id: "roofing", label: "Roofing" },
  { id: "tree", label: "Tree service" },
  { id: "landscaping", label: "Landscaping" },
  { id: "hvac", label: "HVAC / Plumbing" },
];

export type Grade = "strong" | "partial" | "weak";

export const GRADE_POINTS: Record<Grade, number> = {
  strong: 2,
  partial: 1,
  weak: 0,
};

export interface Choice {
  id: string;
  grade: Grade;
  text: string;
  coaching: string;
}

export interface ArmLines {
  acknowledge: string;
  respond: string;
  moveOn: string;
}

export interface Scenario {
  id: string;
  title: string;
  /** Empty = every trade. */
  trades: TradeId[];
  setup: string;
  objection: string | (Partial<Record<TradeId, string>> & { default: string });
  choices: Choice[];
  ideal: ArmLines;
  tip: string;
}

export const SCENARIOS: Scenario[] = [
  {
    id: "gatekeeper",
    title: "The owner isn't here",
    trades: [],
    setup: "You are at the counter. The person in front of you is not the owner.",
    objection: "The owner isn't available. What's this about?",
    choices: [
      {
        id: "book-zoom",
        grade: "strong",
        text: "I'm [Name] with MindVault Studio. I'm not selling a software package — I only need the owner for a short Zoom about whether one revenue leak is worth a $1,000 audit with John. Are they on a job I can catch, or is a 15-minute Zoom easier than me standing here?",
        coaching: "You named who you are, killed the software pitch, and gave the gatekeeper two ways to help: a site catch or a Zoom. That's a move-on.",
      },
      {
        id: "two-minutes",
        grade: "partial",
        text: "I just need two minutes with the owner about AI for their business.",
        coaching: "\"About AI\" sounds like a vendor. You didn't give the gatekeeper a reason to interrupt the owner or a time to book.",
      },
      {
        id: "wait",
        grade: "weak",
        text: "I'll wait. Tell them the first month is free if they come out.",
        coaching: "Waiting burns the room, and the free-month line is the old offer. We don't say that.",
      },
    ],
    ideal: {
      acknowledge: "Totally fair — I don't need to pull them off a job for a lobby pitch.",
      respond: "MindVault doesn't sell a $10,000 package at the door. John does a paid 1-hour AI Revenue Audit, and I only book it when the owner wants it. If they're busy, a 15-minute Zoom is the smaller step.",
      moveOn: "What's better — a number I can text for a 15-minute Zoom this week, or should I catch them at the end of the day?",
    },
    tip: "The gatekeeper's job is to protect the owner. Hand them a specific ask they can repeat in one sentence.",
  },
  {
    id: "slammed",
    title: "They're slammed",
    trades: [],
    setup: "The owner steps out, looks at the trucks, and is already walking back.",
    objection: {
      default: "We're slammed. This is a bad time.",
      roofing: "We're in a storm push. I don't have time for a pitch.",
      tree: "Storm cleanup has us booked out. Not today.",
      landscaping: "Crews are rolling. I can't talk.",
      hvac: "It's a heat wave. Every tech is out. Make it fast.",
    },
    choices: [
      {
        id: "fifteen",
        grade: "strong",
        text: "Then I won't keep you. The leak is usually the call you miss while the crew is out. I'll text two times for a 15-minute Zoom — no deck. If there's nothing there, we hang up. Morning or late afternoon?",
        coaching: "You respected the rush, named the cost of being slammed, and booked the smaller path. That's the right door ask for a skeptical owner.",
      },
      {
        id: "full-pitch",
        grade: "partial",
        text: "It'll only take ten minutes. Let me show you the whole demo right here.",
        coaching: "You heard \"no time\" and offered a longer conversation. The 15-minute Zoom exists for this moment.",
      },
      {
        id: "card",
        grade: "weak",
        text: "No worries. Here's my card — call me when it slows down.",
        coaching: "A card with no time is a maybe. Maybes don't go on the calendar.",
      },
    ],
    ideal: {
      acknowledge: "You're in it — I can see the board.",
      respond: "The companies that lose the job aren't short on leads. They miss the one that calls while every truck is gone. That's what the audit looks at, and you don't have to buy it at the door.",
      moveOn: "I'll put a 15-minute Zoom on the calendar for when the board is quiet. Tuesday at 7:30am or Thursday at 4 — which one?",
    },
    tip: "Busy owners get Path A, the 15-minute discovery. Don't force the $1,000 audit on someone who is trying to leave.",
  },
  {
    id: "email-me",
    title: "Just email me",
    trades: [],
    setup: "The owner is polite and already turning toward the office.",
    objection: "Email me something and I'll take a look.",
    choices: [
      {
        id: "two-times",
        grade: "strong",
        text: "Email is where this dies. I'll text you two times instead. 15 minutes if you want to poke at it, or the 1-hour $1,000 audit with John if you already know calls are slipping. Which one do I send?",
        coaching: "You didn't argue with email. You replaced it with a booked Zoom and let them pick the path.",
      },
      {
        id: "one-pager",
        grade: "partial",
        text: "Sure. I'll email a one-pager and follow up tomorrow.",
        coaching: "You accepted their exit. A follow-up with no time on the calendar is a hope.",
      },
      {
        id: "card-email",
        grade: "weak",
        text: "No problem. The card has my email. Look us up when you can.",
        coaching: "You handed the next step to someone who will not take it.",
      },
    ],
    ideal: {
      acknowledge: "I can send a note — most of those never get opened, and I don't want to waste yours.",
      respond: "This isn't a brochure. It's a Zoom: either 15 minutes to see if there's a leak, or the $1,000 audit with John and a report follow-up if you want the ranked winner.",
      moveOn: "I'll text the invite right now. 15-minute discovery, or the 1-hour audit? And is morning or afternoon better?",
    },
    tip: "\"Send me an email\" is a soft no. Move on to a time, then text the calendar link before you leave the driveway.",
  },
  {
    id: "already-have-it",
    title: "We already have software",
    trades: [],
    setup: "The owner points at a monitor or a tablet in the truck.",
    objection: {
      default: "We already have a system. We're covered.",
      roofing: "We run AccuLynx. We're good.",
      tree: "We've got a scheduling app. We're covered.",
      landscaping: "QuickBooks and a group text. It works.",
      hvac: "We're on ServiceTitan. You're late.",
    },
    choices: [
      {
        id: "keep-it",
        grade: "strong",
        text: "Keep it. We don't rip out your system or sell a $10,000 replacement. The audit looks at the gap between the tool and the money — who answers after hours, which estimates stall, which invoices sit. 15 minutes to see if that gap is real, or the $1,000 audit if you want John to name the winner.",
        coaching: "You protected their current stack and put the conversation on revenue, not features. Both paths are still open.",
      },
      {
        id: "switch",
        grade: "weak",
        text: "Those tools can't do what we do. You should switch.",
        coaching: "You picked a fight with the system they already paid for. Owners defend that purchase.",
      },
      {
        id: "features",
        grade: "partial",
        text: "Nice. Our AI sits on top and does follow-up, scheduling, and quotes automatically.",
        coaching: "Feature list. You never asked which dollar is leaking, and you didn't book a Zoom.",
      },
    ],
    ideal: {
      acknowledge: "Good — don't throw that out. Most of our work starts with the stack you already run.",
      respond: "The audit isn't a new login. John looks at three lanes: Capture & Respond, Convert & Close, and Retain & Collect, and the report names the one winner. Quick wins come before anyone talks about a bigger build.",
      moveOn: "If you want the short version, 15 minutes on Zoom. If you already feel the gap, we book the 1-hour $1,000 audit with John. Which one?",
    },
    tip: "Never lead with a rip-and-replace. The offer is an audit of the money, then quick wins.",
  },
  {
    id: "price",
    title: "$1,000 is a lot",
    trades: [],
    setup: "You named the paid audit. The owner crosses their arms.",
    objection: "A thousand dollars? We're not buying software.",
    choices: [
      {
        id: "not-the-package",
        grade: "strong",
        text: "That's fair to flinch. We are not selling a $10,000 automation package at the door. $1,000 is one hour with John on Zoom plus a report follow-up. You leave with the single winner — Capture & Respond, Convert & Close, or Retain & Collect — and we deploy quick wins before any bigger build. If you want to see whether it's even your problem, the 15-minute discovery is the smaller step. Which one fits?",
        coaching: "You separated the audit from a software purchase, restated what they get, and offered Path A without apologizing for the price.",
      },
      {
        id: "cheaper-than-hire",
        grade: "partial",
        text: "It's less than a part-time hire, and it works 24/7.",
        coaching: "True-ish and still a pitch. You didn't say what the thousand buys, and you didn't offer the 15-minute out.",
      },
      {
        id: "free-month",
        grade: "weak",
        text: "The first 30 days are free, so the price doesn't matter until you see it working.",
        coaching: "That's the old offer. This launch is a paid audit. Don't discount it into a free trial.",
      },
    ],
    ideal: {
      acknowledge: "A thousand dollars should make you pause. I'd pause too if someone said \"software.\"",
      respond: "This isn't the package. It's a 1-hour AI Revenue Audit with John and a report follow-up. You get one ranked winner and quick wins first, so loyalty is earned before anyone quotes a build.",
      moveOn: "We can do the 15-minute discovery if you want to kick the tires, or lock the $1,000 audit if you want the report. Which Zoom am I booking?",
    },
    tip: "Price objections are usually category errors. Say what the money is for, then move back to a specific Zoom.",
  },
  {
    id: "ai-hype",
    title: "AI is a gimmick",
    trades: [],
    setup: "The owner has heard three AI pitches this month.",
    objection: "I've seen the AI stuff. It's hype. My guys know the work.",
    choices: [
      {
        id: "audit-first",
        grade: "strong",
        text: "A lot of it is hype. That's why we don't install anything at the door. John audits where a faster reply, a follow-up, or a collection step would actually make money, and the report names one winner. You can say no after the Zoom. 15 minutes if you're skeptical, or the $1,000 audit if you want the full look. Which do you want on the calendar?",
        coaching: "You agreed with the skepticism and put AOA in the right order: audit before any automation.",
      },
      {
        id: "competitors",
        grade: "weak",
        text: "Your competitors are already using it. You'll get left behind if you wait.",
        coaching: "Fear with nothing to book. Owners have heard this sentence.",
      },
      {
        id: "demo-anyway",
        grade: "partial",
        text: "Let me just play a 60-second demo so you can see it isn't hype.",
        coaching: "A demo can help, but you still owe them the ask. Don't end on the video.",
      },
    ],
    ideal: {
      acknowledge: "Most of what gets called AI right now is a demo looking for a problem.",
      respond: "We start with the audit, not the robot. Across Capture & Respond, Convert & Close, and Retain & Collect, one of those is usually leaking. The report says which, and we only automate that.",
      moveOn: "Skeptical version is a 15-minute Zoom. If you want John to do the full pass, it's the 1-hour audit for $1,000. What time should I hold?",
    },
    tip: "Agree that the category is noisy. Then sell the audit, not the technology.",
  },
  {
    id: "source-of-work",
    title: "We don't need more leads",
    trades: [],
    setup: "The owner thinks you are another lead vendor.",
    objection: {
      default: "Work comes to us. We don't need more leads.",
      roofing: "Storm leads are our marketing. We don't need more leads.",
      tree: "My nephew posts on Facebook. That's enough.",
      landscaping: "Referrals fill the schedule. We're fine.",
      hvac: "Home Depot sends us leads. We're covered.",
    },
    choices: [
      {
        id: "not-more-leads",
        grade: "strong",
        text: "I'm not here to sell you more leads. If referrals or storms already ring the phone, the audit asks what happens next — who answers, which estimates go cold, which invoices sit. That's Convert & Close or Retain & Collect, not another ad. 15-minute Zoom to check, or the $1,000 audit with John if you want it ranked. Which one?",
        coaching: "You left their lead source alone and moved the conversation to the dollar after the lead.",
      },
      {
        id: "more-ads",
        grade: "weak",
        text: "You can always use more leads. We can automate your ads too.",
        coaching: "You confirmed their suspicion. You are now the lead vendor they didn't ask for.",
      },
      {
        id: "facebook",
        grade: "partial",
        text: "Facebook and referrals are great. AI can post for you too.",
        coaching: "You stayed on marketing. The offer is the revenue audit, not a content bot.",
      },
    ],
    ideal: {
      acknowledge: "If the phone already rings, you don't need another lead source. I wouldn't buy one either.",
      respond: "The audit looks past the lead. Capture & Respond is speed. Convert & Close is the estimate that stalls. Retain & Collect is the invoice that sits. John names the one that pays you back.",
      moveOn: "Let's put 15 minutes on Zoom to see if that second step is leaking — or book the 1-hour audit if you want the report. Which day?",
    },
    tip: "Home-service owners are tired of lead pitches. Say \"not more leads\" out loud.",
  },
  {
    id: "partner",
    title: "I need to talk to my partner",
    trades: [],
    setup: "The owner is interested and then hedges.",
    objection: "I should run this by my partner before I commit to anything.",
    choices: [
      {
        id: "both-on-zoom",
        grade: "strong",
        text: "Do that — and put them on the Zoom so you don't have to re-explain it. 15 minutes if you both want the lay of the land, or the 1-hour audit with John if you already want the report. When are you both free?",
        coaching: "You treated the partner as a reason to book, not a reason to leave. The move-on includes both of them.",
      },
      {
        id: "what-specifically",
        grade: "partial",
        text: "Totally fair. What specifically do you need to think about?",
        coaching: "Good listen, and then you stayed at the door. After they answer, you still have to put a Zoom on the calendar.",
      },
      {
        id: "decide-now",
        grade: "weak",
        text: "They'll say the same thing you just said. Let's just book the audit now and you can cancel.",
        coaching: "You argued them out of their partner. That books a no-show.",
      },
    ],
    ideal: {
      acknowledge: "If it's a shared call, your partner should hear it from us, not secondhand.",
      respond: "Nothing gets installed on this Zoom. It's either a 15-minute look or the $1,000 audit with the report follow-up. They can say no on the call.",
      moveOn: "What time are you both in the office? I'll send one invite with both names on it.",
    },
    tip: "A partner is a second attendee. Book them. Don't leave a maybe in the parking lot.",
  },
];

export function objectionText(scenario: Scenario, trade: TradeId): string {
  if (typeof scenario.objection === "string") return scenario.objection;
  return scenario.objection[trade] ?? scenario.objection.default;
}

export function scenariosFor(trade: TradeId | "all"): Scenario[] {
  if (trade === "all") return SCENARIOS;
  return SCENARIOS.filter((scenario) => scenario.trades.length === 0 || scenario.trades.includes(trade));
}
