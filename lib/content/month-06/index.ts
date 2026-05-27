import type { Month } from "../types";
import { week01 } from "./week-01";
import { week02 } from "./week-02";
import { week03 } from "./week-03";
import { week04 } from "./week-04";

export const month06: Month = {
  id: "month-06",
  number: 6,
  title: "Подготовка к экзамену",
  description:
    "1С:Профессионал по УТ + 1С:Специалист по платформе. Структура билетов, разбор задач, 2 пробных экзамена с замером времени.",
  goal:
    "Сдаёшь оба экзамена: тест Профессионала на 13-14 из 14 и Специалиста по платформе с укладыванием в 4 часа из 5.",
  mainArtifact: "10 разобранных билетов + 2 пробных экзамена с журналом готовности.",
  weeks: [week01, week02, week03, week04],
  available: true,
};
