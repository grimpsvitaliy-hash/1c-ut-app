import type { Month } from "../types";
import { week01 } from "./week-01";
import { week02 } from "./week-02";
import { week03 } from "./week-03";
import { week04 } from "./week-04";

export const month02: Month = {
  id: "month-02",
  number: 2,
  title: "СКД глубоко",
  description:
    "Система компоновки данных — главный инструмент отчётности 1С и одна из задач экзамена. Наборы, ресурсы, варианты, расшифровки, программная сборка.",
  goal:
    "Собираешь любой СКД-отчёт с нуля за час: от простого «список продаж» до кросс-таблицы с условным оформлением и расшифровкой.",
  mainArtifact:
    "10+ готовых ERF-отчётов на типовой УТ + шаблоны (продажи, остатки, ABC, движение товаров).",
  weeks: [week01, week02, week03, week04],
  available: true,
};
