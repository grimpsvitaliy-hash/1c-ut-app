"use client";

import { useState } from "react";
import { TopNav } from "@/components/TopNav";
import { CodeEditor } from "@/components/CodeEditor";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { Copy, CheckCheck, Sparkles, RotateCcw } from "lucide-react";
import type { CodeLanguage } from "@/lib/content/types";

type Snippet = {
  id: string;
  title: string;
  language: CodeLanguage;
  code: string;
};

const SNIPPETS: Snippet[] = [
  {
    id: "ostatki",
    title: "Остатки на дату (виртуальная таблица)",
    language: "sql",
    code: `ВЫБРАТЬ
    Остатки.Склад                 КАК Склад,
    Остатки.Номенклатура          КАК Номенклатура,
    Остатки.КоличествоОстаток     КАК Количество
ИЗ
    РегистрНакопления.ТоварыНаСкладах.Остатки(
        &МоментОстатков,
        Склад = &Склад
    ) КАК Остатки
ГДЕ
    Остатки.КоличествоОстаток > 0
УПОРЯДОЧИТЬ ПО
    Склад, Номенклатура
`,
  },
  {
    id: "oboroty-period",
    title: "Обороты с периодичностью (продажи по месяцам)",
    language: "sql",
    code: `ВЫБРАТЬ
    НАЧАЛОПЕРИОДА(Обороты.Период, МЕСЯЦ) КАК Месяц,
    Обороты.Номенклатура                  КАК Номенклатура,
    Обороты.КоличествоОборот               КАК Количество,
    Обороты.СтоимостьОборот                КАК Сумма
ИЗ
    РегистрНакопления.ВыручкаИСебестоимостьПродаж.Обороты(
        &НачалоПериода,
        &КонецПериода,
        Месяц,
    ) КАК Обороты
УПОРЯДОЧИТЬ ПО
    Месяц, Номенклатура
`,
  },
  {
    id: "vt-package",
    title: "Пакет с временной таблицей и индексированием",
    language: "sql",
    code: `// Шаг 1: подготовка списка номенклатуры из заказа
ВЫБРАТЬ
    Строки.Номенклатура КАК Номенклатура,
    Строки.Количество   КАК Количество
ПОМЕСТИТЬ ВТ_Потребность
ИЗ
    &Строки КАК Строки
ИНДЕКСИРОВАТЬ ПО
    Номенклатура
;

// Шаг 2: остатки только по нужным позициям
ВЫБРАТЬ
    Потр.Номенклатура                                     КАК Номенклатура,
    Потр.Количество                                       КАК Нужно,
    ЕСТЬNULL(Ост.КоличествоОстаток, 0)                    КАК Остаток,
    Потр.Количество - ЕСТЬNULL(Ост.КоличествоОстаток, 0)  КАК Дефицит
ИЗ
    ВТ_Потребность КАК Потр
        ЛЕВОЕ СОЕДИНЕНИЕ РегистрНакопления.СвободныеОстатки.Остатки(, ) КАК Ост
        ПО Потр.Номенклатура = Ост.Номенклатура
УПОРЯДОЧИТЬ ПО
    Дефицит УБЫВ
`,
  },
  {
    id: "itogi",
    title: "Итоги по группировкам с иерархией",
    language: "sql",
    code: `ВЫБРАТЬ
    Реализация.Менеджер     КАК Менеджер,
    Реализация.Партнер      КАК Покупатель,
    Реализация.Номенклатура КАК Номенклатура,
    Реализация.Количество   КАК Количество,
    Реализация.Сумма        КАК Сумма
ИЗ
    Документ.РеализацияТоваровУслуг.Товары КАК Реализация
ГДЕ
    Реализация.Ссылка.Проведен
    И Реализация.Ссылка.Дата МЕЖДУ &Начало И &Конец
ИТОГИ
    СУММА(Количество),
    СУММА(Сумма)
ПО
    ОБЩИЕ,
    Менеджер,
    Покупатель
`,
  },
  {
    id: "blokirovka",
    title: "Управляемая блокировка перед чтением остатка",
    language: "bsl",
    code: `Процедура СписатьТовар(Номенклатура, Склад, Количество)

    Блокировка = Новый БлокировкаДанных;
    Элемент = Блокировка.Добавить("РегистрНакопления.ТоварыНаСкладах");
    Элемент.УстановитьЗначение("Склад", Склад);
    Элемент.УстановитьЗначение("Номенклатура", Номенклатура);
    Элемент.Режим = РежимБлокировкиДанных.Исключительный;
    Блокировка.Заблокировать();

    Запрос = Новый Запрос;
    Запрос.Текст =
    "ВЫБРАТЬ
    |   КоличествоОстаток КАК Остаток
    |ИЗ
    |   РегистрНакопления.ТоварыНаСкладах.Остатки(
    |       ,
    |       Склад = &Склад
    |       И Номенклатура = &Номенклатура
    |   ) КАК Остатки";
    Запрос.УстановитьПараметр("Склад", Склад);
    Запрос.УстановитьПараметр("Номенклатура", Номенклатура);

    Выборка = Запрос.Выполнить().Выбрать();
    Остаток = ?(Выборка.Следующий(), Выборка.Остаток, 0);

    Если Остаток < Количество Тогда
        ВызватьИсключение "Не хватает товара на складе";
    КонецЕсли;

    // ... запись расхода в регистр
КонецПроцедуры
`,
  },
  {
    id: "long-op",
    title: "Длительная операция через БСП",
    language: "bsl",
    code: `&НаКлиенте
Процедура ОбработатьВсе(Команда)
    ПараметрыВыполнения = ДлительныеОперацииКлиент.ПараметрыОжидания(ЭтотОбъект);
    ПараметрыВыполнения.ВыводитьПрогрессВыполнения = Истина;

    ОписаниеОповещения = Новый ОписаниеОповещения(
        "ПослеОбработки", ЭтотОбъект);

    Результат = ЗапуститьВФоне();
    ДлительныеОперацииКлиент.ОжидатьЗавершение(
        Результат, ОписаниеОповещения, ПараметрыВыполнения);
КонецПроцедуры

&НаСервере
Функция ЗапуститьВФоне()
    Параметры = Новый Структура;
    Параметры.Вставить("Период", Период);

    Возврат ДлительныеОперации.ВыполнитьВФоне(
        ИдентификаторФормы,
        "МойОбщийМодуль.ОбработатьДокументы",
        Параметры,
        ДлительныеОперации.ПараметрыВыполненияВФоне(УникальныйИдентификатор));
КонецФункции

&НаКлиенте
Процедура ПослеОбработки(Результат, ДополнительныеПараметры) Экспорт
    Если Результат = Неопределено ИЛИ Результат.Статус <> "Выполнено" Тогда
        ПоказатьПредупреждение(, "Не выполнено: " + Результат.КраткоеПредставлениеОшибки);
        Возврат;
    КонецЕсли;
    ПоказатьПредупреждение(, "Готово");
КонецПроцедуры
`,
  },
];

export default function PlaygroundPage() {
  const [current, setCurrent] = useState<Snippet>(SNIPPETS[0]);
  const [code, setCode] = useState(SNIPPETS[0].code);
  const [copied, setCopied] = useState(false);

  function selectSnippet(s: Snippet) {
    setCurrent(s);
    setCode(s.code);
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

  return (
    <div className="min-h-screen">
      <TopNav />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <header className="mb-6 space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-practice/20 bg-practice/5 px-3 py-1 text-xs font-medium text-practice">
            <Sparkles className="h-3 w-3" />
            Запросы и BSL · Справочник
          </div>
          <h1 className="text-3xl font-semibold tracking-tighter sm:text-4xl">
            Песочница и шаблоны
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            Готовые шаблоны типовых запросов и BSL-конструкций. Откопируй,
            вставь в Консоль запросов или модуль — и адаптируй под задачу.
          </p>
        </header>

        <Callout variant="info">
          Код в этом курсе исполняется <strong>в Конфигураторе 1С на твоей машине</strong>,
          а не в браузере. Эта страница — справочник: «помню паттерн смутно — открыл, скопировал, забыл».
        </Callout>

        <div className="mt-6 grid gap-4 lg:grid-cols-[260px_1fr]">
          <aside className="space-y-1">
            <div className="px-1 pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Шаблоны
            </div>
            {SNIPPETS.map((s) => (
              <button
                key={s.id}
                onClick={() => selectSnippet(s)}
                className={
                  "w-full rounded-lg border px-3 py-2.5 text-left text-sm transition-all " +
                  (current.id === s.id
                    ? "border-practice/40 bg-practice/10 text-foreground"
                    : "border-border bg-surface text-muted-foreground hover:border-border-strong hover:bg-surface-2 hover:text-foreground")
                }
              >
                <div className="font-medium leading-snug">{s.title}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-wider opacity-60">
                  {s.language}
                </div>
              </button>
            ))}
          </aside>

          <div className="space-y-3">
            <CodeEditor
              value={code}
              onChange={setCode}
              language={current.language}
              height="540px"
            />
            <div className="flex gap-2">
              <Button onClick={handleCopy} variant="success" size="lg">
                {copied ? (
                  <CheckCheck className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? "Скопировано" : "Скопировать"}
              </Button>
              <Button variant="outline" size="lg" onClick={() => setCode(current.code)}>
                <RotateCcw className="h-3.5 w-3.5" />
                Сбросить
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
