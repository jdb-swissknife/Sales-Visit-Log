import { Link } from "wouter";
import { ClipboardCheck, GraduationCap, MessageSquare, Phone, Swords } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const MODULES = [
  {
    title: "Door Opener Drills",
    body: "Gatekeeper lines and the roofing, tree, landscaping, and HVAC openers, practiced out loud.",
    icon: Phone,
  },
  {
    title: "Objection Handling & ARM Framework",
    body: "Acknowledge, Respond, Move on — the eight door scenarios and the pivot back to a Zoom time.",
    icon: Swords,
  },
  {
    title: "Live Demo Walkthrough",
    body: "The 45-second phone demo and how the first five minutes choose the 15-minute call or the $1,000 audit.",
    icon: MessageSquare,
  },
  {
    title: "Rep Onboarding Checklist",
    body: "Zones Z1–Z8, the first week in the field, and how a visit gets logged before you leave the driveway.",
    icon: ClipboardCheck,
  },
];

export default function TrainingPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3">
        <GraduationCap className="h-7 w-7 text-primary shrink-0 mt-0.5" />
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Training — Coming Soon</h1>
          <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
            Sales-coach and rep onboarding modules are next. Until they land, the door script and the objection drills are already live.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {MODULES.map((module) => (
          <Card key={module.title} className="border-dashed">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <module.icon className="h-4 w-4 text-primary" />
                {module.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground leading-relaxed">{module.body}</p>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Coming soon</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div>
          <p className="font-semibold">Practice today</p>
          <p className="text-sm text-muted-foreground">
            The $1,000 AOA door script and the 8-scenario role-play are ready now.
          </p>
        </div>
        <Link href="/script">
          <Button>Open Script & Role-Play</Button>
        </Link>
      </div>
    </div>
  );
}
