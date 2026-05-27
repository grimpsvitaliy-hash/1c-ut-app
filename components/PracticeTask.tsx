"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import type { PracticeTask } from "@/lib/content/types";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { CodeEditor } from "@/components/CodeEditor";
import {
  RotateCcw,
  Eye,
  EyeOff,
  Check,
  Lightbulb,
  Copy,
  CheckCheck,
  MapPin,
} from "lucide-react";
import {
  getLessonProgress,
  markPracticeDone,
  unmarkPracticeDone,
} from "@/lib/progress";
import { cn } from "@/lib/utils";

function MD({ children }: { children: string }) {
  return (
    <div className="prose-custom">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
        {children}
      </ReactMarkdown>
    </div>
  );
}

export function PracticeTaskBlock({
  task,
  index,
  total,
  lessonId,
}: {
  task: PracticeTask;
  index: number;
  total: number;
  lessonId: string;
}) {
  const [code, setCode] = useState(task.starterCode);
  const [showSolution, setShowSolution] = useState(false);
  const [shownHints, setShownHints] = useState<number>(0);
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const p = getLessonProgress(lessonId);
    setDone(p.practiceCompleted.includes(task.id));
  }, [lessonId, task.id]);

  function handleReset() {
    setCode(task.starterCode);
    setShowSolution(false);
    setShownHints(0);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // noop
    }
  }

  function toggleDone() {
    if (done) {
      unmarkPracticeDone(lessonId, task.id);
      setDone(false);
    } else {
      markPracticeDone(lessonId, task.id);
      setDone(true);
    }
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border bg-surface shadow-soft transition-all",
        done ? "border-success/30" : "border-border",
      )}
    >
      <div className={cn("h-1 w-full", done ? "bg-success" : "bg-practice/40")} />

      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-muted-foreground">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md border border-warning/30 bg-warning/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-warning">
              <MapPin className="h-2.5 w-2.5" /> В Конфигураторе
            </span>
            {done && (
              <span className="inline-flex items-center gap-1 rounded-md bg-success/10 px-2 py-0.5 text-[11px] font-medium text-success">
                <Check className="h-3 w-3" /> Сделано
              </span>
            )}
          </div>
          <Button size="sm" variant={done ? "ghost" : "outline"} onClick={toggleDone}>
            {done ? "Отменить" : "Отметить сделанной"}
          </Button>
        </div>

        <h3 className="text-base font-semibold tracking-tight">{task.title}</h3>

        <MD>{task.description}</MD>

        <CodeEditor
          value={code}
          onChange={setCode}
          language={task.language}
          height="320px"
        />

        <div className="flex flex-wrap gap-2">
          <Button variant="success" onClick={handleCopy}>
            {copied ? (
              <CheckCheck className="h-3.5 w-3.5" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copied ? "Скопировано" : "Скопировать в Конфигуратор"}
          </Button>
          <Button variant="outline" onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5" />
            Сбросить
          </Button>
          {task.hints && task.hints.length > shownHints && (
            <Button variant="ghost" onClick={() => setShownHints((n) => n + 1)}>
              <Lightbulb className="h-3.5 w-3.5" />
              Подсказка {shownHints + 1} / {task.hints.length}
            </Button>
          )}
          {task.solutionCode && (
            <Button
              variant="ghost"
              onClick={() => setShowSolution((s) => !s)}
              className="ml-auto"
            >
              {showSolution ? (
                <EyeOff className="h-3.5 w-3.5" />
              ) : (
                <Eye className="h-3.5 w-3.5" />
              )}
              {showSolution ? "Скрыть решение" : "Показать решение"}
            </Button>
          )}
        </div>

        {task.hints && shownHints > 0 && (
          <div className="space-y-2">
            {task.hints.slice(0, shownHints).map((h, i) => (
              <Callout key={i} variant="tip" title={`Подсказка ${i + 1}`}>
                {h}
              </Callout>
            ))}
          </div>
        )}

        {task.expectedOutput && (
          <div className="space-y-1.5">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">
              Ожидаемый результат
            </div>
            <pre className="overflow-x-auto rounded-lg border border-border bg-surface-2/60 p-3 font-mono text-[12px] leading-relaxed">
              {task.expectedOutput}
            </pre>
          </div>
        )}

        {showSolution && task.solutionCode && (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-muted-foreground">
              <Eye className="h-3 w-3" />
              Эталонное решение
            </div>
            <CodeEditor
              value={task.solutionCode}
              language={task.language}
              height="300px"
              readOnly
            />
            <Callout variant="warning">
              Сначала попробуй сам. Решение — для сравнения, а не для копирования.
            </Callout>
          </div>
        )}
      </div>
    </div>
  );
}
