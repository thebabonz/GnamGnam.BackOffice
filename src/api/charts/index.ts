import { MonthlyCostDataType } from "types/charts";
import client from "../client";

export function getMonthlyCost(
  fromMonth: number,
  fromYear: number,
  toMonth: number,
  toYear: number
): Promise<MonthlyCostDataType[]> {
  return client
    .post("charts/monthly-cost/get", { fromMonth, fromYear, toMonth, toYear })
    .then((res) => res.data.data);
}
