import type { Month } from "../types";
import { week01 } from "./week-01";
import { week02 } from "./week-02";
import { week03 } from "./week-03";
import { week04 } from "./week-04";

export const month05: Month = {
  id: "month-05",
  number: 5,
  title: "Методология УТ 11.5",
  description:
    "УТ как бизнес-система. Архитектура подсистем, циклы продаж и закупок, ордерная схема склада, ценообразование, деньги, себестоимость. 60% билета Профессионала.",
  goal:
    "Понимаешь УТ как бизнес-систему. Можешь объяснить, что произойдёт в каждом регистре при проведении ключевого документа.",
  mainArtifact: "12 настроенных бизнес-кейсов в UT_BLANK + конспект methodology.md.",
  weeks: [week01, week02, week03, week04],
  available: true,
};
