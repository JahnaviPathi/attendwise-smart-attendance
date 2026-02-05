import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Camera,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Flame,
  Loader2,
  LogOut,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

type AttendanceStatus = "idle" | "requesting" | "ready" | "capturing" | "success" | "denied";

function TopBar({ onExit }: { onExit: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <div className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
          <Sparkles className="size-5" />
        </div>
        <div>
          <div className="text-sm font-semibold" data-testid="text-student-title">
            Student check-in
          </div>
          <div className="text-xs text-muted-foreground" data-testid="text-student-subtitle">
            Attendance + wellbeing (prototype)
          </div>
        </div>
      </div>

      <Button variant="outline" onClick={onExit} data-testid="button-exit">
        <LogOut className="mr-2 size-4" />
        Exit
      </Button>
    </div>
  );
}

function StepPill({
  label,
  active,
  done,
}: {
  label: string;
  active?: boolean;
  done?: boolean;
}) {
  return (
    <div
      className={
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs " +
        (active ? "bg-background" : "bg-background/40")
      }
      data-testid={`pill-step-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      {done ? (
        <CheckCircle2 className="size-3.5 text-emerald-600" />
      ) : (
        <span
          className={
            "grid size-4 place-items-center rounded-full text-[10px] " +
            (active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")
          }
        >
          {active ? "•" : ""}
        </span>
      )}
      <span className={done ? "text-foreground" : "text-muted-foreground"}>{label}</span>
    </div>
  );
}

export default function StudentPage() {
  const [, setLocation] = useLocation();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [status, setStatus] = useState<AttendanceStatus>("idle");
  const [confidence, setConfidence] = useState(12);
  const [captureProgress, setCaptureProgress] = useState(0);
  const [markedAt, setMarkedAt] = useState<Date | null>(null);

  const [stress, setStress] = useState(35);
  const [sleep, setSleep] = useState(65);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = useMemo(() => {
    if (submitted) return false;
    return true;
  }, [submitted]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        for (const t of streamRef.current.getTracks()) t.stop();
      }
    };
  }, []);

  async function startCamera() {
    try {
      setStatus("requesting");
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setStatus("ready");
      toast.message("Camera ready", { description: "Align your face in the frame." });
    } catch {
      setStatus("denied");
      toast.error("Camera permission blocked", {
        description: "Allow camera access to continue (prototype).",
      });
    }
  }

  function simulateFaceConfidenceTick() {
    setConfidence((c) => {
      const bump = Math.random() * 14 + 2;
      const drift = (Math.random() - 0.5) * 10;
      const next = Math.max(5, Math.min(98, c + drift + bump));
      return Math.round(next);
    });
  }

  async function markAttendance() {
    if (status !== "ready") return;
    setStatus("capturing");
    setCaptureProgress(0);

    const t0 = performance.now();
    const duration = 1800;

    const loop = () => {
      const p = Math.min(1, (performance.now() - t0) / duration);
      setCaptureProgress(Math.round(p * 100));
      simulateFaceConfidenceTick();

      if (p < 1) {
        requestAnimationFrame(loop);
      } else {
        setMarkedAt(new Date());
        setStatus("success");
        toast.success("Attendance marked", {
          description: "Saved locally for this prototype session.",
        });
      }
    };

    requestAnimationFrame(loop);
  }

  return (
    <div className="min-h-dvh app-surface">
      <div className="pointer-events-none absolute inset-0 subtle-grid" />

      <div className="relative mx-auto max-w-6xl px-4 py-8">
        <TopBar
          onExit={() => {
            if (streamRef.current) {
              for (const t of streamRef.current.getTracks()) t.stop();
              streamRef.current = null;
            }
            setLocation("/login");
          }}
        />

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <Card className="glass noise-overlay overflow-hidden lg:col-span-7">
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-sm font-semibold" data-testid="text-attendance-title">
                    Attendance
                  </div>
                  <div className="text-sm text-muted-foreground" data-testid="text-attendance-subtitle">
                    Use the camera step to verify presence.
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <StepPill label="Camera" active={status !== "success"} done={status === "success"} />
                  <StepPill label="Confirm" active={status === "capturing"} />
                </div>
              </div>

              <Separator className="my-5" />

              <div className="grid gap-4">
                <div className="relative overflow-hidden rounded-2xl border bg-background/40">
                  <div className="aspect-video">
                    <video
                      ref={videoRef}
                      className="h-full w-full object-cover"
                      playsInline
                      muted
                      data-testid="video-camera"
                    />
                  </div>

                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-background/80 px-3 py-1 text-xs text-muted-foreground shadow-sm">
                      <Camera className="size-4" />
                      <span data-testid="text-camera-status">
                        {status === "idle" && "Camera off"}
                        {status === "requesting" && "Requesting…"}
                        {status === "ready" && "Ready"}
                        {status === "capturing" && "Capturing…"}
                        {status === "success" && "Marked"}
                        {status === "denied" && "Permission blocked"}
                      </span>
                    </div>

                    <div className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-background/80 px-3 py-1 text-xs text-muted-foreground shadow-sm">
                      <ShieldCheck className="size-4" />
                      <span data-testid="text-privacy-hint">On-device in real build</span>
                    </div>

                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="size-[78%] rounded-[2rem] border border-white/40 shadow-[0_0_0_1px_rgba(0,0,0,.2)]" />
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center justify-between gap-3 rounded-2xl border bg-background/70 px-4 py-3 shadow-sm">
                        <div className="min-w-0">
                          <div className="text-xs text-muted-foreground" data-testid="text-confidence-label">
                            Face match confidence (prototype)
                          </div>
                          <div
                            className="text-sm font-semibold"
                            data-testid="text-confidence-value"
                          >
                            {confidence}%
                          </div>
                        </div>
                        <div className="w-40 sm:w-56">
                          <Progress value={confidence} data-testid="progress-confidence" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {status === "capturing" && (
                  <div className="rounded-2xl border bg-background/50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-sm font-medium" data-testid="text-capture-progress-label">
                        Verifying…
                      </div>
                      <div className="text-sm text-muted-foreground" data-testid="text-capture-progress-value">
                        {captureProgress}%
                      </div>
                    </div>
                    <div className="mt-3">
                      <Progress value={captureProgress} data-testid="progress-capture" />
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={status === "ready" ? "default" : "secondary"}
                    onClick={startCamera}
                    disabled={status === "requesting" || status === "capturing" || status === "success"}
                    data-testid="button-start-camera"
                  >
                    {status === "requesting" ? (
                      <>
                        <Loader2 className="mr-2 size-4 animate-spin" />
                        Starting…
                      </>
                    ) : (
                      <>
                        <Camera className="mr-2 size-4" />
                        Start camera
                      </>
                    )}
                  </Button>

                  <Button
                    onClick={markAttendance}
                    disabled={status !== "ready"}
                    data-testid="button-mark-attendance"
                  >
                    Mark attendance
                    <ChevronRight className="ml-2 size-4" />
                  </Button>

                  {status === "denied" && (
                    <div className="inline-flex items-center gap-2 rounded-xl border bg-background/50 px-3 py-2 text-xs text-muted-foreground">
                      <CircleAlert className="size-4" />
                      <span data-testid="text-camera-denied">Enable camera permission to proceed.</span>
                    </div>
                  )}

                  {status === "success" && markedAt && (
                    <Badge className="bg-emerald-600 text-white" data-testid="badge-attendance-marked">
                      Marked {markedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </Badge>
                  )}
                </div>

                <div className="text-xs text-muted-foreground" data-testid="text-attendance-disclaimer">
                  This mockup simulates face detection confidence. A real implementation would run
                  face detection locally and store only the minimum necessary data.
                </div>
              </div>
            </div>
          </Card>

          <Card className="glass noise-overlay overflow-hidden lg:col-span-5">
            <div className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold" data-testid="text-wellbeing-title">
                    Wellbeing check-in
                  </div>
                  <div className="text-sm text-muted-foreground" data-testid="text-wellbeing-subtitle">
                    Quick pulse to help spot patterns.
                  </div>
                </div>
                <Badge variant="secondary" data-testid="badge-60sec">~60 sec</Badge>
              </div>

              <Separator className="my-5" />

              <Tabs defaultValue="stress" data-testid="tabs-wellbeing">
                <TabsList className="grid w-full grid-cols-2" data-testid="tablist-wellbeing">
                  <TabsTrigger value="stress" data-testid="tab-wellbeing-stress">
                    Stress
                  </TabsTrigger>
                  <TabsTrigger value="sleep" data-testid="tab-wellbeing-sleep">
                    Sleep
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="stress" className="mt-4 space-y-4">
                  <div className="rounded-2xl border bg-background/50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-sm font-medium" data-testid="text-stress-label">
                        How stressed do you feel right now?
                      </div>
                      <div className="text-sm font-semibold" data-testid="text-stress-value">
                        {stress}/100
                      </div>
                    </div>
                    <div className="mt-3">
                      <Slider
                        value={[stress]}
                        onValueChange={(v) => setStress(v[0] ?? 0)}
                        max={100}
                        step={1}
                        data-testid="slider-stress"
                      />
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                      <Flame className="size-4" />
                      <span data-testid="text-stress-hint">Tip: pick your first honest number.</span>
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <div className="text-sm font-medium" data-testid="text-notes-label">
                      Optional note
                    </div>
                    <Textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Anything you want your teacher to know?"
                      className="min-h-24"
                      data-testid="textarea-notes"
                    />
                  </div>
                </TabsContent>

                <TabsContent value="sleep" className="mt-4 space-y-4">
                  <div className="rounded-2xl border bg-background/50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-sm font-medium" data-testid="text-sleep-label">
                        How rested do you feel?
                      </div>
                      <div className="text-sm font-semibold" data-testid="text-sleep-value">
                        {sleep}/100
                      </div>
                    </div>
                    <div className="mt-3">
                      <Slider
                        value={[sleep]}
                        onValueChange={(v) => setSleep(v[0] ?? 0)}
                        max={100}
                        step={1}
                        data-testid="slider-sleep"
                      />
                    </div>
                    <div className="mt-3 text-xs text-muted-foreground" data-testid="text-sleep-hint">
                      Higher = you feel more rested.
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              <Separator className="my-5" />

              <div className="flex flex-col gap-3">
                <Button
                  disabled={!canSubmit}
                  onClick={() => {
                    setSubmitted(true);
                    toast.success("Check-in submitted", {
                      description: "Saved locally for this prototype session.",
                    });
                  }}
                  data-testid="button-submit-checkin"
                >
                  Submit check-in
                </Button>

                <div className="rounded-2xl border bg-background/50 p-4">
                  <div className="text-xs text-muted-foreground" data-testid="text-wellbeing-summary-label">
                    Summary
                  </div>
                  <div className="mt-1 text-sm" data-testid="text-wellbeing-summary">
                    Stress: <span className="font-semibold">{stress}/100</span> · Sleep: <span className="font-semibold">{sleep}/100</span>
                    {notes.trim().length ? (
                      <>
                        {" "}· Note: <span className="font-semibold">{notes.trim().slice(0, 40)}{notes.trim().length > 40 ? "…" : ""}</span>
                      </>
                    ) : null}
                  </div>
                </div>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="rounded-2xl border bg-emerald-500/10 p-4 text-sm"
                    data-testid="status-checkin-submitted"
                  >
                    <div className="flex items-center gap-2 font-medium text-emerald-700">
                      <CheckCircle2 className="size-4" />
                      Submitted
                    </div>
                    <div className="mt-1 text-muted-foreground">
                      In a real build, this would be stored securely and visible in the teacher dashboard.
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
