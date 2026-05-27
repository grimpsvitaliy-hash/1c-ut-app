import Link from "next/link";
import { roadmap } from "@/lib/content";
import { TopNav } from "@/components/TopNav";
import { GlobalStats } from "@/components/GlobalStats";
import { MonthCard } from "@/components/MonthCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Database, Target } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <TopNav />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
        <div className="space-y-16">
          {/* HERO */}
          <section className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
            <div className="absolute inset-0 bg-dot-pattern opacity-50" />
            <div className="absolute -top-24 right-0 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-quiz/15 blur-3xl" />

            <div className="relative space-y-6 p-8 sm:p-12">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
                <Sparkles className="h-3 w-3" />
                6 месяцев · 10–15 ч/нед · УТ 11.5
              </div>

              <div className="space-y-3">
                <h1 className="max-w-2xl text-4xl font-semibold tracking-tighter sm:text-5xl">
                  От junior 1С к{" "}
                  <span className="gradient-text">Специалисту по УТ</span>
                  <span className="text-muted-foreground">.</span>
                </h1>
                <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                  Интерактивная программа: запросы, СКД, обработки, расширения,
                  методология Управления торговлей и подготовка к экзаменам
                  1С:Профессионал и 1С:Специалист. Прогресс сохраняется автоматически.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link href="/week/m1-w1">
                  <Button size="lg">
                    Начать с недели 1
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/month/month-01">
                  <Button size="lg" variant="outline">
                    Обзор месяца 1
                  </Button>
                </Link>
              </div>
            </div>
          </section>

          {/* STATS */}
          <section className="space-y-3">
            <div className="flex items-baseline justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Прогресс
              </h2>
            </div>
            <GlobalStats />
          </section>

          {/* PLAN */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                План
              </h2>
              <span className="rounded-md bg-surface-2 px-2 py-0.5 text-[11px] font-medium tabular-nums text-muted-foreground">
                {roadmap.months.filter((m) => m.available).length} /{" "}
                {roadmap.months.length}
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {roadmap.months.map((month) => (
                <MonthCard key={month.id} month={month} />
              ))}
            </div>
          </section>

          {/* PRINCIPLES */}
          <section className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Сначала навыки, потом экзамен",
                text: "4 месяца платформы (запросы, СКД, обработки, расширения) → методология УТ → разбор билетов.",
                icon: <Database className="h-4 w-4" />,
                color: "text-theory bg-theory/10",
              },
              {
                title: "Практика в Конфигураторе",
                text: "Все задачи решаются в УТ 11.5 у тебя на машине. Шаблоны и решения копируются одной кнопкой.",
                icon: <Sparkles className="h-4 w-4" />,
                color: "text-quiz bg-quiz/10",
              },
              {
                title: "Цель — сертификат",
                text: "1С:Профессионал по УТ + 1С:Специалист по платформе. Месяц 6: разбор билетов и пробные экзамены.",
                icon: <Target className="h-4 w-4" />,
                color: "text-practice bg-practice/10",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-border bg-surface p-5 shadow-soft transition-shadow hover:shadow-soft-lg"
              >
                <div
                  className={`mb-3 flex h-8 w-8 items-center justify-center rounded-lg ${f.color}`}
                >
                  {f.icon}
                </div>
                <div className="text-sm font-semibold tracking-tight">{f.title}</div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                  {f.text}
                </p>
              </div>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}
