import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CalendarCheck2,
  GraduationCap,
  LogOut,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Student = {
  id: string;
  name: string;
  classId: string;
};

type AttendanceRecord = {
  id: string;
  studentId: string;
  date: string;
  status: "present" | "late" | "absent";
};

type StressRecord = {
  id: string;
  studentId: string;
  date: string;
  stress: number;
  sleep: number;
};

const classes = [
  // CSE
  { id: "CSE-1", label: "CSE 1st Year" }, { id: "CSE-2", label: "CSE 2nd Year" }, { id: "CSE-3", label: "CSE 3rd Year" }, { id: "CSE-4", label: "CSE 4th Year" },
  // CSD
  { id: "CSD-1", label: "CSD 1st Year" }, { id: "CSD-2", label: "CSD 2nd Year" }, { id: "CSD-3", label: "CSD 3rd Year" }, { id: "CSD-4", label: "CSD 4th Year" },
  // CSM
  { id: "CSM-1", label: "CSM 1st Year" }, { id: "CSM-2", label: "CSM 2nd Year" }, { id: "CSM-3", label: "CSM 3rd Year" }, { id: "CSM-4", label: "CSM 4th Year" },
  // CAI
  { id: "CAI-1", label: "CAI 1st Year" }, { id: "CAI-2", label: "CAI 2nd Year" }, { id: "CAI-3", label: "CAI 3rd Year" }, { id: "CAI-4", label: "CAI 4th Year" },
  // CSC
  { id: "CSC-1", label: "CSC 1st Year" }, { id: "CSC-2", label: "CSC 2nd Year" }, { id: "CSC-3", label: "CSC 3rd Year" }, { id: "CSC-4", label: "CSC 4th Year" },
  // IT
  { id: "IT-1", label: "IT 1st Year" }, { id: "IT-2", label: "IT 2nd Year" }, { id: "IT-3", label: "IT 3rd Year" }, { id: "IT-4", label: "IT 4th Year" },
  // ECE
  { id: "ECE-1", label: "ECE 1st Year" }, { id: "ECE-2", label: "ECE 2nd Year" }, { id: "ECE-3", label: "ECE 3rd Year" }, { id: "ECE-4", label: "ECE 4th Year" },
  // EEE
  { id: "EEE-1", label: "EEE 1st Year" }, { id: "EEE-2", label: "EEE 2nd Year" }, { id: "EEE-3", label: "EEE 3rd Year" }, { id: "EEE-4", label: "EEE 4th Year" },
  // MECH
  { id: "MECH-1", label: "MECH 1st Year" }, { id: "MECH-2", label: "MECH 2nd Year" }, { id: "MECH-3", label: "MECH 3rd Year" }, { id: "MECH-4", label: "MECH 4th Year" },
];

const students: Student[] = [
  { id: "s1", name: "Aisha Khan", classId: "CSE-1" },
  { id: "s2", name: "Noah Patel", classId: "CSE-1" },
  { id: "s3", name: "Sofia Chen", classId: "CSD-1" },
  { id: "s4", name: "Mateo Garcia", classId: "IT-1" },
  { id: "s5", name: "Lina Ibrahim", classId: "ECE-1" },
];

const attendance: AttendanceRecord[] = [
  { id: "a1", studentId: "s1", date: "2026-02-01", status: "present" },
  { id: "a2", studentId: "s2", date: "2026-02-01", status: "late" },
  { id: "a3", studentId: "s3", date: "2026-02-01", status: "present" },
  { id: "a4", studentId: "s4", date: "2026-02-01", status: "absent" },
  { id: "a5", studentId: "s5", date: "2026-02-01", status: "present" },
  { id: "a6", studentId: "s1", date: "2026-02-02", status: "present" },
  { id: "a7", studentId: "s2", date: "2026-02-02", status: "present" },
  { id: "a8", studentId: "s3", date: "2026-02-02", status: "late" },
  { id: "a9", studentId: "s4", date: "2026-02-02", status: "present" },
  { id: "a10", studentId: "s5", date: "2026-02-02", status: "present" },
  { id: "a11", studentId: "s1", date: "2026-02-03", status: "present" },
  { id: "a12", studentId: "s2", date: "2026-02-03", status: "present" },
  { id: "a13", studentId: "s3", date: "2026-02-03", status: "present" },
  { id: "a14", studentId: "s4", date: "2026-02-03", status: "late" },
  { id: "a15", studentId: "s5", date: "2026-02-03", status: "absent" },
];

const stress: StressRecord[] = [
  { id: "w1", studentId: "s1", date: "2026-01-30", stress: 38, sleep: 68 },
  { id: "w2", studentId: "s1", date: "2026-02-01", stress: 44, sleep: 62 },
  { id: "w3", studentId: "s1", date: "2026-02-03", stress: 52, sleep: 58 },
  { id: "w4", studentId: "s2", date: "2026-01-30", stress: 28, sleep: 74 },
  { id: "w5", studentId: "s2", date: "2026-02-01", stress: 35, sleep: 70 },
  { id: "w6", studentId: "s2", date: "2026-02-03", stress: 40, sleep: 66 },
  { id: "w7", studentId: "s3", date: "2026-01-30", stress: 46, sleep: 60 },
  { id: "w8", studentId: "s3", date: "2026-02-01", stress: 50, sleep: 57 },
  { id: "w9", studentId: "s3", date: "2026-02-03", stress: 62, sleep: 51 },
  { id: "w10", studentId: "s4", date: "2026-01-30", stress: 42, sleep: 64 },
  { id: "w11", studentId: "s4", date: "2026-02-01", stress: 45, sleep: 59 },
  { id: "w12", studentId: "s4", date: "2026-02-03", stress: 48, sleep: 61 },
  { id: "w13", studentId: "s5", date: "2026-01-30", stress: 33, sleep: 72 },
  { id: "w14", studentId: "s5", date: "2026-02-01", stress: 36, sleep: 67 },
  { id: "w15", studentId: "s5", date: "2026-02-03", stress: 55, sleep: 56 },
];

function StatCard({
  icon,
  label,
  value,
  hint,
  testId,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint: string;
  testId: string;
}) {
  return (
    <Card className="glass noise-overlay overflow-hidden">
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs text-muted-foreground" data-testid={`${testId}-label`}>
              {label}
            </div>
            <div className="mt-1 text-2xl font-semibold" data-testid={`${testId}-value`}>
              {value}
            </div>
            <div className="mt-1 text-xs text-muted-foreground" data-testid={`${testId}-hint`}>
              {hint}
            </div>
          </div>
          <div className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
            {icon}
          </div>
        </div>
      </div>
    </Card>
  );
}

export default function TeacherPage() {
  const [, setLocation] = useLocation();
  const [classId, setClassId] = useState(classes[0]?.id ?? "CSE-1");
  const [query, setQuery] = useState("");

  const classStudents = useMemo(() => {
    return students.filter((s) => s.classId === classId);
  }, [classId]);

  const filteredStudents = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return classStudents;
    return classStudents.filter((s) => s.name.toLowerCase().includes(q));
  }, [classStudents, query]);

  const attendanceForClass = useMemo(() => {
    const ids = new Set(classStudents.map((s) => s.id));
    return attendance.filter((a) => ids.has(a.studentId));
  }, [classStudents]);

  const presentRate = useMemo(() => {
    if (!attendanceForClass.length) return 0;
    const present = attendanceForClass.filter((a) => a.status === "present").length;
    return Math.round((present / attendanceForClass.length) * 100);
  }, [attendanceForClass]);

  const latestDate = useMemo(() => {
    const d = attendanceForClass.map((a) => a.date).sort().at(-1);
    return d ?? "2026-02-03";
  }, [attendanceForClass]);

  const todayRows = useMemo(() => {
    const rows = classStudents.map((s) => {
      const rec = attendance
        .filter((a) => a.studentId === s.id)
        .sort((a, b) => a.date.localeCompare(b.date))
        .at(-1);
      return { student: s, rec };
    });
    return rows;
  }, [classStudents]);

  const trendData = useMemo(() => {
    const ids = new Set(classStudents.map((s) => s.id));
    const rows = stress
      .filter((r) => ids.has(r.studentId))
      .reduce<Record<string, { date: string; stressAvg: number; sleepAvg: number; n: number }>>(
        (acc, r) => {
          if (!acc[r.date]) acc[r.date] = { date: r.date, stressAvg: 0, sleepAvg: 0, n: 0 };
          acc[r.date].stressAvg += r.stress;
          acc[r.date].sleepAvg += r.sleep;
          acc[r.date].n += 1;
          return acc;
        },
        {},
      );

    return Object.values(rows)
      .map((d) => ({
        date: d.date,
        stressAvg: Math.round(d.stressAvg / d.n),
        sleepAvg: Math.round(d.sleepAvg / d.n),
      }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [classStudents]);

  const todaysAbsent = useMemo(() => {
    const latest = latestDate;
    const ids = new Set(classStudents.map((s) => s.id));
    const recs = attendance.filter((a) => a.date === latest && ids.has(a.studentId));
    const abs = recs.filter((r) => r.status === "absent").length;
    return abs;
  }, [classStudents, latestDate]);

  return (
    <div className="min-h-dvh app-surface">
      <div className="pointer-events-none absolute inset-0 subtle-grid" />

      <div className="relative mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs text-muted-foreground shadow-sm">
              <ShieldCheck className="size-4" />
              <span data-testid="text-teacher-privacy">Aggregated insights view</span>
            </div>
            <h1 className="h1-display text-3xl font-semibold" data-testid="text-teacher-title">
              Teacher dashboard
            </h1>
            <p className="max-w-2xl text-sm text-muted-foreground" data-testid="text-teacher-subtitle">
              Attendance records and wellbeing trends (mock data) to help you spot patterns early.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" onClick={() => setLocation("/login")} data-testid="button-logout">
              <LogOut className="mr-2 size-4" />
              Log out
            </Button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={<Users className="size-5" />}
            label="Students"
            value={`${classStudents.length}`}
            hint={`In ${classes.find((c) => c.id === classId)?.label ?? classId}`}
            testId="stat-students"
          />
          <StatCard
            icon={<CalendarCheck2 className="size-5" />}
            label="Present rate"
            value={`${presentRate}%`}
            hint={`Based on latest records`}
            testId="stat-present"
          />
          <StatCard
            icon={<Activity className="size-5" />}
            label="Avg stress"
            value={`${trendData.at(-1)?.stressAvg ?? 0}/100`}
            hint="Class average (latest day)"
            testId="stat-stress"
          />
          <StatCard
            icon={<BarChart3 className="size-5" />}
            label="Absent today"
            value={`${todaysAbsent}`}
            hint={`Latest date: ${latestDate}`}
            testId="stat-absent"
          />
        </div>

        <Card className="glass noise-overlay mt-6 overflow-hidden">
          <div className="p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <div className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <GraduationCap className="size-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold" data-testid="text-class-title">
                    Class overview
                  </div>
                  <div className="text-sm text-muted-foreground" data-testid="text-class-subtitle">
                    Filter by class and search students.
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-2" role="group" aria-label="Classes">
                  <select 
                    value={classId} 
                    onChange={(e) => setClassId(e.target.value)}
                    className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-[200px]"
                    data-testid="select-class"
                  >
                    <optgroup label="Computer Science (CSE)">
                      {classes.filter(c => c.id.startsWith("CSE")).map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </optgroup>
                    <optgroup label="Data Science (CSD)">
                      {classes.filter(c => c.id.startsWith("CSD")).map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </optgroup>
                    <optgroup label="AI & ML (CSM)">
                      {classes.filter(c => c.id.startsWith("CSM")).map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </optgroup>
                    <optgroup label="AI (CAI)">
                      {classes.filter(c => c.id.startsWith("CAI")).map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </optgroup>
                    <optgroup label="Cyber Security (CSC)">
                      {classes.filter(c => c.id.startsWith("CSC")).map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </optgroup>
                    <optgroup label="Information Tech (IT)">
                      {classes.filter(c => c.id.startsWith("IT")).map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </optgroup>
                    <optgroup label="Electronics (ECE)">
                      {classes.filter(c => c.id.startsWith("ECE")).map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </optgroup>
                    <optgroup label="Electrical (EEE)">
                      {classes.filter(c => c.id.startsWith("EEE")).map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </optgroup>
                    <optgroup label="Mechanical (MECH)">
                      {classes.filter(c => c.id.startsWith("MECH")).map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </optgroup>
                  </select>
                </div>

                <div className="relative w-full sm:w-auto">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search student…"
                    className="pl-9 w-full sm:w-[250px]"
                    data-testid="input-search-student"
                  />
                </div>
              </div>
            </div>

            <Separator className="my-5" />

            <Tabs defaultValue="attendance" data-testid="tabs-teacher">
              <TabsList className="grid w-full grid-cols-2 sm:w-[340px]" data-testid="tablist-teacher">
                <TabsTrigger value="attendance" data-testid="tab-teacher-attendance">
                  Attendance
                </TabsTrigger>
                <TabsTrigger value="wellbeing" data-testid="tab-teacher-wellbeing">
                  Wellbeing
                </TabsTrigger>
              </TabsList>

              <TabsContent value="attendance" className="mt-4">
                <div className="overflow-hidden rounded-2xl border bg-background/40">
                  <Table data-testid="table-attendance">
                    <TableHeader>
                      <TableRow>
                        <TableHead data-testid="th-student">Student</TableHead>
                        <TableHead data-testid="th-status">Latest status</TableHead>
                        <TableHead data-testid="th-date">Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {todayRows
                        .filter((r) =>
                          filteredStudents.some((s) => s.id === r.student.id),
                        )
                        .map((r, idx) => {
                          const st = r.rec?.status ?? "absent";
                          const chip =
                            st === "present"
                              ? "bg-emerald-600 text-white"
                              : st === "late"
                                ? "bg-amber-500 text-white"
                                : "bg-rose-600 text-white";
                          return (
                            <TableRow key={r.student.id} data-testid={`row-attendance-${idx}`}>
                              <TableCell data-testid={`cell-student-${r.student.id}`}>
                                <div className="font-medium">{r.student.name}</div>
                                <div className="text-xs text-muted-foreground">
                                  {classes.find((c) => c.id === r.student.classId)?.label ?? r.student.classId}
                                </div>
                              </TableCell>
                              <TableCell data-testid={`cell-status-${r.student.id}`}>
                                <Badge className={chip} data-testid={`badge-status-${r.student.id}`}>
                                  {st}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-muted-foreground" data-testid={`cell-date-${r.student.id}`}>
                                {r.rec?.date ?? latestDate}
                              </TableCell>
                            </TableRow>
                          );
                        })}
                    </TableBody>
                  </Table>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border bg-background/50 p-4">
                  <div className="text-sm text-muted-foreground" data-testid="text-attendance-footnote">
                    Demo data only. In production, records would be stored securely and auditable.
                  </div>
                  <Button variant="outline" data-testid="button-export">
                    Export
                    <ArrowUpRight className="ml-2 size-4" />
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="wellbeing" className="mt-4">
                <div className="grid gap-4 lg:grid-cols-5">
                  <div className="rounded-2xl border bg-background/40 p-4 lg:col-span-2">
                    <div className="text-sm font-semibold" data-testid="text-wellbeing-panel-title">
                      Trend notes
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground" data-testid="text-wellbeing-panel-desc">
                      This view intentionally emphasizes trends and outliers rather than individual answers.
                    </div>
                    <Separator className="my-4" />
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="text-muted-foreground">Latest class avg stress</div>
                        <div className="font-semibold" data-testid="text-class-stress-latest">
                          {trendData.at(-1)?.stressAvg ?? 0}/100
                        </div>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="text-muted-foreground">Latest class avg sleep</div>
                        <div className="font-semibold" data-testid="text-class-sleep-latest">
                          {trendData.at(-1)?.sleepAvg ?? 0}/100
                        </div>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="text-muted-foreground">Data points</div>
                        <div className="font-semibold" data-testid="text-class-data-points">
                          {trendData.length}
                        </div>
                      </div>
                    </div>
                  </div>

                  <Card className="glass noise-overlay overflow-hidden lg:col-span-3">
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <div className="text-sm font-semibold" data-testid="text-chart-title">
                            Class wellbeing trend
                          </div>
                          <div className="text-sm text-muted-foreground" data-testid="text-chart-subtitle">
                            Average stress vs sleep across recent days.
                          </div>
                        </div>
                        <Badge variant="secondary" data-testid="badge-chart-range">Last 5</Badge>
                      </div>

                      <Separator className="my-4" />

                      <div className="h-[260px]" data-testid="chart-wellbeing">
                        <ChartContainer
                          config={{
                            stressAvg: { label: "Stress", color: "hsl(var(--chart-4))" },
                            sleepAvg: { label: "Sleep", color: "hsl(var(--chart-2))" },
                          }}
                        >
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trendData} margin={{ left: 10, right: 10 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                              <XAxis
                                dataKey="date"
                                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                                axisLine={{ stroke: "hsl(var(--border))" }}
                                tickLine={false}
                              />
                              <YAxis
                                domain={[0, 100]}
                                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                                axisLine={{ stroke: "hsl(var(--border))" }}
                                tickLine={false}
                              />
                              <Tooltip content={<ChartTooltipContent />} />
                              <Legend />
                              <Area
                                type="monotone"
                                dataKey="stressAvg"
                                stroke="hsl(var(--chart-4))"
                                fill="hsl(var(--chart-4))"
                                fillOpacity={0.18}
                                strokeWidth={2}
                              />
                              <Area
                                type="monotone"
                                dataKey="sleepAvg"
                                stroke="hsl(var(--chart-2))"
                                fill="hsl(var(--chart-2))"
                                fillOpacity={0.18}
                                strokeWidth={2}
                              />
                            </AreaChart>
                          </ResponsiveContainer>
                        </ChartContainer>
                      </div>
                    </div>
                  </Card>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="mt-4 rounded-2xl border bg-background/50 p-4 text-sm text-muted-foreground"
                  data-testid="text-wellbeing-disclaimer"
                >
                  This prototype uses mock data. If you want real logins, secure Firebase storage, and
                  role-based access enforcement, we’ll need to upgrade this prototype into a full app.
                </motion.div>
              </TabsContent>
            </Tabs>
          </div>
        </Card>
      </div>
    </div>
  );
}
