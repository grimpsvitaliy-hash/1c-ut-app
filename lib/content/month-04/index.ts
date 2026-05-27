import type { Month } from "../types";
import { week01 } from "./week-01";
import { week02 } from "./week-02";
import { week03 } from "./week-03";
import { week04 } from "./week-04";

export const month04: Month = {
  id: "month-04",
  number: 4,
  title: "Расширения, регистры, обмены",
  description:
    "Все виды регистров, расширения конфигурации (CFE), HTTP-сервисы, обмен через ПланыОбмена и Конвертация данных 3.0.",
  goal:
    "Расширяешь УТ без правки самой конфигурации. Поднимаешь HTTP-сервис. Делаешь обмен между двумя базами через КД 3.",
  mainArtifact:
    "Расширение УТ с HTTP-сервисом + рабочий обмен через ПланыОбмена с другой базой.",
  weeks: [week01, week02, week03, week04],
  available: true,
};
