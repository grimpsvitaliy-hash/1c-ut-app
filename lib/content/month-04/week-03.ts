import type { Lesson } from "../types";

export const week03: Lesson = {
  id: "m4-w3",
  monthId: "month-04",
  weekNumber: 15,
  title: "HTTP-сервисы, REST, JSON",
  goal:
    "Поднимаешь HTTP-сервис в УТ, который отдаёт и принимает JSON. Работаешь с внешним API.",
  estimatedHours: "15 ч",
  theory: [
    {
      id: "http",
      title: "HTTP-сервис: устройство",
      estimatedMinutes: 10,
      blocks: [
        {
          type: "text",
          content:
            "HTTP-сервис в платформе — это объект конфигурации с шаблонами URL и обработчиками методов (GET/POST/PUT/DELETE). Публикуется через веб-сервер (Apache/IIS).",
        },
      ],
    },
    {
      id: "json",
      title: "Работа с JSON",
      estimatedMinutes: 8,
      blocks: [
        {
          type: "code",
          language: "bsl",
          caption: "Чтение и запись JSON",
          content: `// Запись JSON
Запись = Новый ЗаписьJSON;
Запись.УстановитьСтроку();
ЗаписатьJSON(Запись, Структура);
ТекстJSON = Запись.Закрыть();

// Чтение JSON
Чтение = Новый ЧтениеJSON;
Чтение.УстановитьСтроку(ТекстJSON);
Объект = ПрочитатьJSON(Чтение);
`,
        },
      ],
    },
  ],
  quiz: [
    {
      id: "q1",
      type: "single-choice",
      question: "Чтобы HTTP-сервис стал доступен извне, надо:",
      options: [
        { id: "a", text: "Только включить его в составе конфигурации" },
        { id: "b", text: "Опубликовать базу через веб-сервер (Apache/IIS)" },
        { id: "c", text: "Включить флаг «Удалённый доступ» в свойствах конфигурации" },
        { id: "d", text: "Запустить отдельный процесс 1С:HTTPServer" },
      ],
      correctOptionId: "b",
      explanation:
        "HTTP-сервис обслуживается веб-сервером, который проксирует запросы в 1С. Без публикации базы — недоступен.",
    },
    {
      id: "q2",
      type: "single-choice",
      question: "В обработчике HTTP-сервиса упало исключение. Что увидит клиент по умолчанию?",
      options: [
        { id: "a", text: "JSON с описанием ошибки" },
        { id: "b", text: "Стандартный 500 с трудночитаемым ответом" },
        { id: "c", text: "Тот же запрос успешно завершится" },
        { id: "d", text: "Ничего — 1С будет ретраить" },
      ],
      correctOptionId: "b",
      explanation:
        "Платформа отдаст 500 с базовым описанием. Лучше оборачивать обработчик в Попытка-Исключение и возвращать осмысленный JSON.",
    },
    {
      id: "q3",
      type: "single-choice",
      question: "Объект 1С для записи JSON:",
      options: [
        { id: "a", text: "ЗаписьJSON и функция ЗаписатьJSON" },
        { id: "b", text: "JSONWriter" },
        { id: "c", text: "ТекстJSON" },
        { id: "d", text: "Structure.ToJSON()" },
      ],
      correctOptionId: "a",
      explanation: "Стандартный паттерн: создать ЗаписьJSON, вызвать ЗаписатьJSON(Запись, Объект), получить строку через Закрыть().",
    },
  ],
  practice: [
    {
      id: "p1",
      title: "HTTP-сервис: получение остатков",
      description:
        "Шаблон /api/v1/stock. Метод GET, query: ?warehouse=GUID&item=GUID. Ответ — JSON `{warehouse, item, qty, asOf}`. Авторизация Basic через пользователей 1С.",
      starterCode: `// HTTP-сервис → Шаблон URL: /api/v1/stock
// Метод GET → Обработчик GET

Функция СтокGET(Запрос)
    Ответ = Новый HTTPСервисОтвет(200);
    // ... прочитать query, выполнить запрос остатков, сформировать JSON
    Возврат Ответ;
КонецФункции
`,
      language: "bsl",
      runnable: false,
    },
    {
      id: "p2",
      title: "Клиент внешнего API: курсы ЦБ",
      description:
        "Обработка, которая обращается к https://api.cbr-xml-daily.ru/daily_json.js, парсит JSON, заполняет регистр КурсыВалют.",
      starterCode: `Процедура ОбновитьКурсы()
    Соединение = Новый HTTPСоединение("api.cbr-xml-daily.ru", , , , , , Новый ЗащищенноеСоединениеOpenSSL);
    Запрос = Новый HTTPЗапрос("/daily_json.js");
    Ответ = Соединение.Получить(Запрос);
    // ПрочитатьJSON, заполнить регистр
КонецПроцедуры
`,
      language: "bsl",
      runnable: false,
    },
  ],
  checkpoint: [
    "HTTP-сервис работает, проверен через Postman/curl",
    "Шаблон точки доступа — в notes/02_http_services.md",
    "Клиент API получает данные и заполняет регистр",
  ],
};
