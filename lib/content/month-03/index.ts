import type { Month } from "../types";
import { week01 } from "./week-01";
import { week02 } from "./week-02";
import { week03 } from "./week-03";
import { week04 } from "./week-04";

export const month03: Month = {
  id: "month-03",
  number: 3,
  title: "Управляемые формы и обработки",
  description:
    "Жизненный цикл формы, контексты клиент/сервер, фоновые задания, БСП «Длительные операции» и «Дополнительные отчёты и обработки».",
  goal:
    "Пишешь любую внешнюю обработку за 1-3 часа: массовая правка, выгрузка, отчёт-обработка с фоновым выполнением и БСП-подключением.",
  mainArtifact: "6+ EPF-обработок, подключённых к УТ через БСП.",
  weeks: [week01, week02, week03, week04],
  available: true,
};
