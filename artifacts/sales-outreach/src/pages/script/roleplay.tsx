import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  GRADE_POINTS,
  SCENARIOS,
  TRADES,
  objectionText,
  scenariosFor,
  type Choice,
  type Grade,
  type TradeId,
} from "./roleplay-data";

const GRADE_LABEL: Record<Grade, string> = {
  strong: "Strong",
  partial: "Partial",
  weak: "Weak",
};

const GRADE_CLASS: Record<Grade, string> = {
  strong: "border-emerald-500/50 bg-emerald-500/10",
  partial: "border-amber-500/50 bg-amber-500/10",
  weak: "border-rose-500/40 bg-rose-500/10",
};

export function RolePlay() {
  const [trade, setTrade] = useState<TradeId | "all">("roofing");
  const scenarios = useMemo(() => scenariosFor(trade), [trade]);
  const [index, setIndex] = useState(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [finished, setFinished] = useState(false);

  const scenario = scenarios[Math.min(index, Math.max(scenarios.length - 1, 0))];
  const spoken = scenario
    ? trade === "all"
      ? typeof scenario.objection === "string"
        ? scenario.objection
        : scenario.objection.default
      : objectionText(scenario, trade)
    : "";
  const picked = scenario?.choices.find((choice) => choice.id === pickedId) ?? null;
  const maxScore = scenarios.length * GRADE_POINTS.strong;

  function selectTrade(next: TradeId | "all") {
    setTrade(next);
    setIndex(0);
    setPickedId(null);
    setScore(0);
    setAnswered(0);
    setFinished(false);
  }

  function choose(choice: Choice) {
    if (pickedId) return;
    setPickedId(choice.id);
    setScore((current) => current + GRADE_POINTS[choice.grade]);
    setAnswered((current) => current + 1);
  }

  function next() {
    if (index + 1 >= scenarios.length) {
      setFinished(true);
      return;
    }
    setIndex((current) => current + 1);
    setPickedId(null);
  }

  function restart() {
    setIndex(0);
    setPickedId(null);
    setScore(0);
    setAnswered(0);
    setFinished(false);
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        {[
          ["Acknowledge", "Say the true part of what they feel."],
          ["Respond", "One sentence on the audit, not a feature list."],
          ["Move on", "Pivot to a Zoom time. Path A or Path B."],
        ].map(([title, body]) => (
          <div key={title} className="rounded-xl border border-border bg-muted/30 p-3">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">{title}</p>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{body}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <TradeChip active={trade === "all"} onClick={() => selectTrade("all")} label="All trades" />
        {TRADES.map((item) => (
          <TradeChip
            key={item.id}
            active={trade === item.id}
            onClick={() => selectTrade(item.id)}
            label={item.label}
          />
        ))}
      </div>

      <div className="flex items-center justify-between text-sm">
        <p className="text-muted-foreground">
          {finished ? "Round complete" : `Scenario ${Math.min(index + 1, scenarios.length)} of ${scenarios.length}`}
        </p>
        <p className="font-semibold">
          Score {score}
          <span className="text-muted-foreground font-normal"> / {maxScore}</span>
        </p>
      </div>

      {finished ? (
        <RoundSummary score={score} maxScore={maxScore} answered={answered} total={scenarios.length} onRestart={restart} />
      ) : scenario ? (
        <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{scenario.title}</p>
            <p className="text-sm text-muted-foreground mt-1">{scenario.setup}</p>
          </div>
          <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-1">They say</p>
            <p className="text-foreground text-base leading-relaxed">"{spoken}"</p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Your response</p>
            {scenario.choices.map((choice) => {
              const selected = pickedId === choice.id;
              const locked = pickedId !== null;
              return (
                <button
                  key={choice.id}
                  type="button"
                  disabled={locked}
                  onClick={() => choose(choice)}
                  className={`w-full text-left rounded-xl border p-3 transition-colors ${
                    selected
                      ? GRADE_CLASS[choice.grade]
                      : locked
                        ? "border-border opacity-60"
                        : "border-border hover:border-foreground/40 hover:bg-muted/40"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{choice.text}</p>
                  {selected && (
                    <div className="mt-2 flex items-start gap-2">
                      <Badge variant="secondary" className="shrink-0">
                        {GRADE_LABEL[choice.grade]} · {GRADE_POINTS[choice.grade]} pts
                      </Badge>
                      <p className="text-xs text-muted-foreground leading-relaxed">{choice.coaching}</p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {picked && (
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Ideal MindVault rebuttal</p>
              <ArmLine label="Acknowledge" text={scenario.ideal.acknowledge} />
              <ArmLine label="Respond" text={scenario.ideal.respond} />
              <ArmLine label="Move on" text={scenario.ideal.moveOn} emphasize />
              <p className="text-xs text-muted-foreground leading-relaxed border-t border-border pt-3">
                Coaching tip: {scenario.tip}
              </p>
              <Button type="button" onClick={next} className="w-full sm:w-auto">
                {index + 1 >= scenarios.length ? "See score" : "Next scenario"}
              </Button>
            </div>
          )}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">No scenarios for this trade yet.</p>
      )}

      <p className="text-xs text-muted-foreground">
        {SCENARIOS.length} door scenarios. Grades: strong books the Zoom, partial stays in the pitch, weak uses the old free-trial habit or walks away without a time.
      </p>
    </div>
  );
}

function TradeChip({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
        active
          ? "bg-primary text-primary-foreground border-primary"
          : "bg-background text-muted-foreground border-border hover:text-foreground"
      }`}
    >
      {label}
    </button>
  );
}

function ArmLine({ label, text, emphasize }: { label: string; text: string; emphasize?: boolean }) {
  return (
    <div className={emphasize ? "rounded-lg bg-background border border-primary/30 p-3" : ""}>
      <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className={`text-sm leading-relaxed mt-0.5 ${emphasize ? "font-medium" : ""}`}>{text}</p>
    </div>
  );
}

function RoundSummary({
  score,
  maxScore,
  answered,
  total,
  onRestart,
}: {
  score: number;
  maxScore: number;
  answered: number;
  total: number;
  onRestart: () => void;
}) {
  const ratio = maxScore === 0 ? 0 : score / maxScore;
  const headline = ratio >= 0.85 ? "You booked the Zoom." : ratio >= 0.5 ? "Close, then move on faster." : "You're still pitching. Book the time.";
  return (
    <div className="rounded-2xl border border-border bg-card p-5 space-y-3">
      <p className="text-lg font-semibold">{headline}</p>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {score} of {maxScore} across {answered} of {total} scenarios. A strong answer acknowledges them, says what the $1,000 audit actually is, and ends on a 15-minute discovery or the 1-hour audit with John. The next line is always a time.
      </p>
      <Button type="button" onClick={onRestart}>
        Practice again
      </Button>
    </div>
  );
}
