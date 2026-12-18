import { useState } from "react";
import { ChevronLeft, ChevronRight, Clock, MessageSquare, Swords } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RolePlay } from "./roleplay";
import { TRADES, type TradeId } from "./roleplay-data";

const OWNER_OPENERS: Record<TradeId, { line: string; lane: string }> = {
  roofing: {
    lane: "Capture & Respond",
    line: "When a storm lead comes in after hours, who answers — you, or voicemail? Most roofing companies around Savannah lose the job in the first ten minutes, not on the roof.",
  },
  tree: {
    lane: "Capture & Respond",
    line: "After a storm the phone melts. How many of those calls turn into a booked estimate, and how many die in voicemail while the crew is already on a removal?",
  },
  landscaping: {
    lane: "Convert & Close",
    line: "You book the season, then spend nights on \"are you coming Thursday?\" texts. Where does it fall through — the estimate, the reminder, or the invoice?",
  },
  hvac: {
    lane: "Capture & Respond",
    line: "It's 95 degrees, the AC dies, and three companies get the call. Who answers first — your office, or the shop that texted back in sixty seconds? Same question on a plumbing no-heat call in January.",
  },
};

interface Step {
  id: string;
  label: string;
  time?: string;
  color: string;
  accent: string;
}

const STEPS: Step[] = [
  { id: "offer", label: "The Offer", color: "border-violet-500", accent: "bg-violet-500" },
  { id: "gatekeeper", label: "Gatekeeper", time: "20 sec", color: "border-sky-500", accent: "bg-sky-500" },
  { id: "owner", label: "Owner opener", time: "30 sec", color: "border-amber-500", accent: "bg-amber-500" },
  { id: "demo", label: "Phone demo", time: "45 sec", color: "border-emerald-500", accent: "bg-emerald-500" },
  { id: "close", label: "Two paths", time: "30 sec", color: "border-orange-500", accent: "bg-orange-500" },
  { id: "remember", label: "Remember", color: "border-primary", accent: "bg-primary" },
];

export default function ScriptPage() {
  const [mode, setMode] = useState<"script" | "practice">("script");

  return (
    <div className="flex flex-col h-full">
      <div className="mb-4">
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <MessageSquare className="h-6 w-6 text-primary" />
          MindVault Script
        </h1>
        <p className="text-muted-foreground mt-1">
          Savannah D2D · $1,000 AOA audit · book the Zoom before you leave
        </p>
      </div>

      <div className="flex gap-2 mb-4">
        <Button
          type="button"
          variant={mode === "script" ? "default" : "outline"}
          onClick={() => setMode("script")}
          className="flex-1 sm:flex-none"
        >
          <MessageSquare className="h-4 w-4" />
          Script
        </Button>
        <Button
          type="button"
          variant={mode === "practice" ? "default" : "outline"}
          onClick={() => setMode("practice")}
          className="flex-1 sm:flex-none"
        >
          <Swords className="h-4 w-4" />
          Objection role-play
        </Button>
      </div>

      {mode === "practice" ? <RolePlay /> : <ScriptWalkthrough />}
    </div>
  );
}

function ScriptWalkthrough() {
  const [current, setCurrent] = useState(0);
  const [trade, setTrade] = useState<TradeId>("roofing");
  const step = STEPS[current];

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="flex items-center gap-1.5 mb-4">
        {STEPS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-200 ${
              i === current ? "w-8 bg-primary" : "w-2 bg-muted hover:bg-muted-foreground/50"
            }`}
            aria-label={item.label}
          />
        ))}
      </div>

      <div className={`flex-1 rounded-2xl border-2 ${step.color} bg-card p-4 sm:p-6 flex flex-col min-h-[420px]`}>
        <div className="flex items-center justify-between mb-5 gap-2">
          <div className="flex items-center gap-2">
            <div className={`h-3 w-3 rounded-full ${step.accent}`} />
            <span className="font-bold text-lg text-foreground">{step.label}</span>
          </div>
          {step.time && (
            <div className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1">
              <Clock className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs font-semibold text-muted-foreground">{step.time}</span>
            </div>
          )}
        </div>
        <div className="flex-1 overflow-y-auto">
          {step.id === "offer" && <OfferStep />}
          {step.id === "gatekeeper" && <GatekeeperStep />}
          {step.id === "owner" && <OwnerStep trade={trade} onTrade={setTrade} />}
          {step.id === "demo" && <DemoStep />}
          {step.id === "close" && <CloseStep />}
          {step.id === "remember" && <RememberStep />}
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-2">
        <Button
          variant="outline"
          onClick={() => setCurrent((c) => c - 1)}
          disabled={current === 0}
          className="flex items-center gap-2"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </Button>
        <span className="text-sm text-muted-foreground font-medium">
          {current + 1} / {STEPS.length}
        </span>
        <Button
          onClick={() => setCurrent((c) => c + 1)}
          disabled={current === STEPS.length - 1}
          className="flex items-center gap-2"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function OfferStep() {
  return (
    <div className="space-y-4">
      <p className="text-muted-foreground text-sm uppercase tracking-widest font-semibold">
        Audit, Optimize, Automate
      </p>
      <p className="text-lg text-foreground leading-relaxed">
        We don't try to sell a $10,000 automation package. For $1,000, John runs a 1-hour Zoom AI Revenue Audit and a report follow-up call.
      </p>
      <p className="text-sm text-foreground leading-relaxed">
        They leave with a tailored report: the #1 revenue-generating AI winner across Capture & Respond, Convert & Close, and Retain & Collect. We deploy quick wins first and earn the next step. Automate only after the audit says where the money is.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {["Capture & Respond", "Convert & Close", "Retain & Collect"].map((lane) => (
          <div key={lane} className="rounded-xl bg-violet-500/10 border border-violet-500/30 p-3 text-center">
            <span className="text-violet-400 font-bold text-xs leading-tight">{lane}</span>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-muted/50 border border-border p-4 space-y-2">
        <p className="text-sm text-muted-foreground font-medium">The door ask, after the first 5 minutes:</p>
        <p className="text-sm text-foreground">
          <span className="font-semibold">Path A — 15-minute Zoom discovery</span> for the busy or skeptical owner.
        </p>
        <p className="text-sm text-foreground">
          <span className="font-semibold">Path B — 1-hour $1,000 audit</span> with John, plus the report follow-up, for the owner who is already in it.
        </p>
        <p className="text-destructive text-sm font-medium">Book one of those. No maybes, no free trial.</p>
      </div>
    </div>
  );
}

function GatekeeperStep() {
  return (
    <div className="space-y-4">
      <p className="text-muted-foreground text-sm italic">Smile. You are not here to pitch the person at the counter.</p>
      <div className="rounded-xl bg-sky-500/10 border border-sky-500/30 p-5">
        <p className="text-foreground text-base leading-relaxed">
          "Hi, I'm <strong>[NAME]</strong> with MindVault Studio. I'm not selling software or a $10,000 package. I need two minutes with the owner — we do a paid AI Revenue Audit for home-service companies, and I only book it when there's a real revenue leak. Who handles that here?"
        </p>
      </div>
      <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-400">If they block you</p>
        <p className="text-sm text-foreground leading-relaxed">
          "Totally fair. I'm only in this part of Savannah today. Is the owner on a job I can catch, or is a 15-minute Zoom later this week easier than me standing in the lobby?"
        </p>
      </div>
      <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-green-400">If the owner is here</p>
        <p className="text-sm text-foreground font-semibold">Thank them. Turn to the owner opener for the trade in front of you.</p>
      </div>
    </div>
  );
}

function OwnerStep({ trade, onTrade }: { trade: TradeId; onTrade: (trade: TradeId) => void }) {
  const opener = OWNER_OPENERS[trade];
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {TRADES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onTrade(item.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
              trade === item.id
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-muted-foreground"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="text-xs font-bold uppercase tracking-wider text-amber-400">Opens on {opener.lane}</p>
      <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-5">
        <p className="text-foreground leading-relaxed">"{opener.line}"</p>
      </div>
      <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Then the offer, one breath</p>
        <p className="text-sm text-foreground leading-relaxed">
          "We don't try to sell you a $10,000 automation package. For $1,000, John does a 1-hour Zoom AI Revenue Audit and a report follow-up. You get the one winner — Capture & Respond, Convert & Close, or Retain & Collect — and we put quick wins in place before anyone talks about a bigger build."
        </p>
      </div>
      <p className="text-xs text-muted-foreground">Pause after the question. The first five minutes decide Path A or Path B. Don't monologue.</p>
    </div>
  );
}

function DemoStep() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-4">
        <p className="text-foreground font-semibold">Phone out. Forty-five seconds. Then stop talking.</p>
        <p className="text-foreground mt-2">
          "Can I show you this on my phone? A lead hits after hours, a reply goes out before the other company calls back, and the appointment lands on the calendar."
        </p>
      </div>
      <div className="space-y-2">
        {[
          "\"This is one piece — not the whole company on autopilot.\"",
          "\"The audit finds which lane actually pays: Capture & Respond, Convert & Close, or Retain & Collect.\"",
          "\"You stay in control. Nothing goes to a customer until you say it does. Quick wins first.\"",
        ].map((line, i) => (
          <div key={line} className="flex gap-3 items-start rounded-lg bg-muted/40 border border-border p-3">
            <span className="text-emerald-400 font-bold text-sm shrink-0">{i + 1}</span>
            <p className="text-sm text-foreground leading-relaxed">{line}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        If their eyes are on the phone and they're asking questions, you're on Path B. If they're polite and glancing at the door, you're on Path A. Either way, go to the close.
      </p>
    </div>
  );
}

function CloseStep() {
  return (
    <div className="space-y-4">
      <p className="text-muted-foreground text-sm">Read the first five minutes. Two Zooms. Pick one.</p>
      <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-400">Path A — busy or skeptical</p>
        <p className="text-sm text-foreground leading-relaxed">
          "You don't have to decide on the audit at the door. Let's do a 15-minute Zoom discovery — no deck, no package. If there's nothing there, we hang up."
        </p>
        <p className="text-foreground font-semibold">"Morning or afternoon this week?"</p>
        <p className="text-xs text-amber-400 font-bold uppercase tracking-wider">Name, mobile, email. Text the invite before you leave.</p>
      </div>
      <div className="rounded-xl bg-green-500/10 border border-green-500/30 p-4 space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-green-400">Path B — engaged</p>
        <p className="text-sm text-foreground leading-relaxed">
          "You're already seeing it. Next step is the 1-hour AI Revenue Audit with John — $1,000, and it includes the report follow-up call. You leave with the one winner to build first, not a catalog."
        </p>
        <p className="text-foreground font-semibold">"I can hold Thursday at 10 or Friday at 2. Which one do I lock?"</p>
        <p className="text-xs text-green-400 font-bold uppercase tracking-wider">Book both the audit and the report follow-up. Confirm who pays.</p>
      </div>
      <div className="rounded-xl bg-muted/30 border border-border p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Hard no</p>
        <p className="text-sm text-foreground mt-1">"Appreciate it. I'll get out of the way."</p>
        <p className="text-xs text-muted-foreground font-semibold mt-1 uppercase tracking-wider">Leave clean. Don't drop a card and call it a follow-up.</p>
      </div>
    </div>
  );
}

function RememberStep() {
  const rules = [
    { num: "1", title: "AOA order", body: "Audit, then optimize, then automate. Never open with the $10,000 build." },
    { num: "2", title: "Two paths", body: "15-minute discovery, or the 1-hour $1,000 audit with John and the report follow-up." },
    { num: "3", title: "Five minutes", body: "Skeptical owners get Path A. Engaged owners get Path B. Don't force the paid audit." },
    { num: "4", title: "Quick wins", body: "The report names one winner. Deploy that first. Loyalty before the package." },
    { num: "5", title: "Book it", body: "Name, mobile, email, time. The invite goes out before you reach the truck." },
  ];
  return (
    <div className="space-y-3">
      {rules.map((rule) => (
        <div key={rule.num} className="flex gap-4 items-start rounded-xl bg-primary/10 border border-primary/20 p-4">
          <span className="text-primary font-black text-2xl leading-none shrink-0">{rule.num}</span>
          <div>
            <p className="text-primary font-bold text-sm uppercase tracking-wider">{rule.title}</p>
            <p className="text-foreground mt-0.5 leading-relaxed">{rule.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
