import type { Month } from "../types";
import { week01 } from "./week-01";
import { week02 } from "./week-02";
import { week03 } from "./week-03";
import { week04 } from "./week-04";

export const month01: Month = {
  id: "month-01",
  number: 1,
  title: "Запросы — от средних к сложным",
  description:
    "Соединения, виртуальные таблицы, временные таблицы, пакеты, итоги, управляемые блокировки. Фундамент всей дальнейшей разработки и одна из четырёх задач на экзамене.",
  goal:
    "К концу месяца ты пишешь любой запрос с виртуальными таблицами, пакетами и иерархическими итогами за 30 минут.",
  mainArtifact:
    "Библиотека из 25+ запросов на типовой УТ с разбором плана выполнения. Лежит в month-01-queries/library.md.",
  weeks: [week01, week02, week03, week04],
  available: true,
};
