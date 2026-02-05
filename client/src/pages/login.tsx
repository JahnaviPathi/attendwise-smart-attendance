import { useMemo, useState } from "react";
import { useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import {
  GraduationCap,
  ShieldCheck,
  UserRound,
  Users,
  Camera,
  LineChart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

type Role = "student" | "teacher";

function Feature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div
      className="flex items-start gap-3 rounded-xl border bg-background/50 p-3"
      data-testid={`card-feature-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="mt-0.5 grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-sm font-semibold" data-testid={`text-feature-title-${title}`}
        >
          {title}
        </div>
        <div
          className="text-sm text-muted-foreground"
          data-testid={`text-feature-desc-${title}`}
        >
          {desc}
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const [role, setRole] = useState<Role>("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const canContinue = useMemo(() => {
    if (!email.includes("@")) return false;
    if (password.length < 3) return false;
    return true;
  }, [email, password]);

  return (
    <div className="min-h-dvh app-surface">
      <div className="pointer-events-none absolute inset-0 subtle-grid" />

      <div className="relative mx-auto flex min-h-dvh max-w-6xl items-center px-4 py-10">
        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs text-muted-foreground shadow-sm">
              <ShieldCheck className="size-4" />
              <span data-testid="text-badge-privacy">Privacy-first wellbeing + attendance</span>
            </div>

            <div className="space-y-3">
              <h1
                className="h1-display text-balance text-4xl font-semibold leading-[1.05] sm:text-5xl"
                data-testid="text-app-title"
              >
                AttendWise
              </h1>
              <p
                className="max-w-xl text-pretty text-base text-muted-foreground sm:text-lg"
                data-testid="text-app-subtitle"
              >
                A smart attendance and wellbeing check-in flow designed for students
                and teachers—fast to use, easy to review.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Feature
                icon={<Camera className="size-4" />}
                title="Camera check-in"
                desc="Guided capture + confidence meter (prototype)."
              />
              <Feature
                icon={<LineChart className="size-4" />}
                title="Stress pulse"
                desc="60-second questionnaire with trend insights."
              />
              <Feature
                icon={<Users className="size-4" />}
                title="Class view"
                desc="Teachers get a clean dashboard by class."
              />
              <Feature
                icon={<GraduationCap className="size-4" />}
                title="Role-based"
                desc="Student vs teacher flows stay separate."
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" data-testid="badge-prototype-note">
                Prototype mode
              </Badge>
              <span className="text-xs text-muted-foreground" data-testid="text-prototype-note">
                No real authentication / Firebase in this mockup yet.
              </span>
            </div>
          </div>

          <Card className="glass noise-overlay overflow-hidden">
            <div className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-sm font-semibold" data-testid="text-login-title">
                    Sign in
                  </div>
                  <div className="text-sm text-muted-foreground" data-testid="text-login-subtitle">
                    Choose your role to see the right experience.
                  </div>
                </div>
                <div className="hidden items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs text-muted-foreground sm:flex">
                  <UserRound className="size-4" />
                  <span data-testid="text-login-hint">Demo login</span>
                </div>
              </div>

              <Separator className="my-5" />

              <Tabs
                value={role}
                onValueChange={(v) => setRole(v as Role)}
                data-testid="tabs-role"
              >
                <TabsList className="grid w-full grid-cols-2" data-testid="tablist-role">
                  <TabsTrigger value="student" data-testid="tab-student">
                    Student
                  </TabsTrigger>
                  <TabsTrigger value="teacher" data-testid="tab-teacher">
                    Teacher
                  </TabsTrigger>
                </TabsList>

                <div className="mt-4 grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name" data-testid="label-name">
                      Display name
                    </Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={role === "teacher" ? "Ms. Rivera" : "Aisha K."}
                      data-testid="input-name"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="email" data-testid="label-email">
                      School email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={role === "teacher" ? "teacher@school.edu" : "student@school.edu"}
                      data-testid="input-email"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="password" data-testid="label-password">
                      Password
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="•••"
                      data-testid="input-password"
                    />
                  </div>

                  <TabsContent value="student" className="m-0">
                    <div className="rounded-xl border bg-background/50 p-3 text-sm text-muted-foreground">
                      <div className="font-medium text-foreground" data-testid="text-student-blurb-title">
                        Student flow
                      </div>
                      <div data-testid="text-student-blurb">
                        Mark attendance with a guided camera step, then answer a short
                        stress check-in.
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="teacher" className="m-0">
                    <div className="rounded-xl border bg-background/50 p-3 text-sm text-muted-foreground">
                      <div className="font-medium text-foreground" data-testid="text-teacher-blurb-title">
                        Teacher flow
                      </div>
                      <div data-testid="text-teacher-blurb">
                        View attendance history and wellbeing trends across your
                        classes.
                      </div>
                    </div>
                  </TabsContent>

                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={role}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                    >
                      <Button
                        className="w-full"
                        disabled={!canContinue}
                        onClick={() => {
                          setLocation(role === "teacher" ? "/teacher" : "/student");
                        }}
                        data-testid="button-continue"
                      >
                        Continue as {role}
                      </Button>
                    </motion.div>
                  </AnimatePresence>

                  <div className="text-xs text-muted-foreground" data-testid="text-login-footer">
                    This is a UI prototype. In a real build, login, role checks, and
                    storage would be handled securely.
                  </div>
                </div>
              </Tabs>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
