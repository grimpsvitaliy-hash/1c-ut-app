# 1С УТ Roadmap — интерактивный курс

Веб-приложение для прохождения курса «От junior 1С к Специалисту по Управлению торговлей».

- 6 месяцев программы (запросы → СКД → формы/обработки → расширения/обмены → методология УТ → экзамен)
- Теория, опросники с моментальной проверкой, практические задачи
- Подсветка SQL / BSL / XML через Monaco Editor
- Прогресс сохраняется в браузере (`localStorage`) + опциональная синхронизация через GitHub Gist
- Минималистичный дизайн в стиле Linear / Vercel, тёмная и светлая темы

Курс собирается как Next.js приложение и **деплоится на Vercel в один клик**.

---

## Быстрый старт локально

### Один раз: поставить Node.js

LTS-версия 20.x или 22.x: <https://nodejs.org/>

Если PowerShell ругается на политику исполнения скриптов:
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

### Каждый день: режим разработки

```powershell
npm install        # один раз, ~3-5 минут
npm run dev        # http://localhost:3000
```

Hot reload — поправил `lib/content/month-XX/week-XX.ts`, страница сама обновилась.

---

## Деплой на Vercel

Самый быстрый путь — через GitHub:

1. **Создай репозиторий** на GitHub (например, `1c-ut-app`).
2. Из папки проекта:
   ```powershell
   git init
   git add .
   git commit -m "init"
   git branch -M main
   git remote add origin https://github.com/<твой-юзер>/1c-ut-app.git
   git push -u origin main
   ```
3. Зайди на <https://vercel.com> → **Add New → Project** → импортируй репозиторий.
4. Vercel сам определит, что это Next.js. Жмёшь **Deploy** — через ~2 минуты получаешь URL вида `1c-ut-app-shalay.vercel.app`.

Дальше **каждый `git push` в `main`** автоматически пересобирает и обновляет приложение. Превью-окружения создаются на каждую ветку и PR.

### Альтернатива — Vercel CLI без GitHub

```powershell
npm install -g vercel
vercel
```
Следуй промптам — получишь URL без репозитория. Подходит для прототипа, но git-флоу удобнее.

### Альтернатива — статический экспорт

Если хочешь полностью статическую сборку (для GitHub Pages / Netlify Drop / флешки):

1. В `next.config.mjs` раскомментируй `output: "export"` и `trailingSlash: true`.
2. `npm run build` создаст папку `out/` с готовым HTML/CSS/JS.
3. Кидаешь `out/` на любой статический хостинг.

---

## Структура проекта

```
1c-ut-app/
├── app/                              # Next.js App Router
│   ├── page.tsx                      # главная (план)
│   ├── month/[monthId]/page.tsx      # обзор месяца
│   ├── week/[weekId]/page.tsx        # урок недели
│   ├── exam/[monthId]/page.tsx       # экзамен месяца
│   ├── playground/page.tsx           # справочник шаблонов запросов и BSL
│   └── settings/page.tsx             # тема, GitHub-sync, экспорт прогресса
├── components/
│   ├── ui/                           # Button, Card, Badge, Tabs, Progress, Callout
│   ├── LessonView.tsx                # вкладки: Теория / Квиз / Практика / Чекпоинт
│   ├── ExamView.tsx                  # экзамен месяца
│   ├── TheoryRenderer.tsx
│   ├── Quiz.tsx                      # квиз с проверкой
│   ├── PracticeTask.tsx              # задача с просмотром BSL/SQL + копирование
│   ├── CodeEditor.tsx                # Monaco с подсветкой SQL/BSL/XML
│   └── ...
├── lib/
│   ├── content/                      # контент уроков как TypeScript-модули
│   │   ├── types.ts
│   │   ├── index.ts                  # сборка всех месяцев
│   │   └── month-01..06/             # 6 месяцев × 4 недели
│   ├── progress.ts                   # localStorage + экспорт/импорт прогресса
│   ├── exam.ts                       # генерация экзамена месяца
│   ├── github-sync.ts                # автосинхронизация через Gist
│   └── utils.ts
└── package.json
```

---

## Как устроен контент

Каждый урок — объект `Lesson` из [`lib/content/types.ts`](lib/content/types.ts):

```ts
{
  id: "m1-w1",
  monthId: "month-01",
  weekNumber: 1,
  title: "Соединения и условия отбора",
  goal: "Уверенно соединяешь 3-4 таблицы...",
  estimatedHours: "12-13 ч",
  theory: [/* TheorySection[] */],
  quiz: [/* QuizQuestion[] */],
  practice: [/* PracticeTask[] */],
  checkpoint: ["Создана папка...", "..."],
}
```

В `PracticeTask` поле `language` может быть `"sql" | "bsl" | "xml" | "json" | "text"`. Поле `runnable: false` для всех задач курса — BSL не запускается в браузере, задачи решаются в Конфигураторе на твоей машине.

### Что готово / что заглушка

- **Месяц 1 (Запросы)** — **полный** контент: теория, квизы, практики, шаблоны решений
- **Месяцы 2-6** — **рабочий каркас**: цели, базовая теория, 2-3 квиза и 2-3 практики на неделю. Полная методичка лежит в `C:\Claude\1c-ut-roadmap\` — её легко перенести в приложение по мере прохождения курса

Чтобы дополнить неделю — открой `lib/content/month-XX/week-XX.ts` и расширь поля `theory`, `quiz`, `practice`. Hot reload сразу подхватит изменения в `npm run dev`.

---

## Особенности (отличие от AI Engineer-приложения)

Это приложение клонировано из шаблона `ai-engineer-app`, но адаптировано под 1С:

- **Убран Pyodide** — BSL/1С нельзя запустить в браузере, задачи делаются в Конфигураторе на твоей машине
- **CodeEditor** поддерживает SQL и BSL (через подсветку VB, ближайшую к синтаксису 1С)
- **PracticeTask** = «открой шаблон → скопируй → вставь в Конфигуратор → отметь сделанной»
- **Playground** — справочник готовых паттернов запросов и BSL, не песочница исполнения

---

## Полезное

- **Основная методичка**: `C:\Claude\1c-ut-roadmap\` — там же лежит полный текст всех месяцев в Markdown
- **Портфолио артефактов**: `C:\Claude\1c-ut-portfolio\` (создаёшь в первый вечер) — все ERF, EPF, CFE, скрины
- **Базы УТ**: `UT_LAB` (демо), `UT_BLANK` (чистая), `UT_LAB_2` (для обмена в месяце 4)

---

## Технологии

- **Next.js 15** (App Router) + **React 19**
- **TypeScript** — типизация контента и компонентов
- **Tailwind CSS** — минималистичная палитра zinc + один акцент
- **shadcn-style компоненты** (вручную)
- **Monaco Editor** — VS Code-редактор в браузере, подсветка SQL/BSL/XML
- **react-markdown** + **rehype-highlight** — markdown с подсветкой кода
- **lucide-react** — иконки
