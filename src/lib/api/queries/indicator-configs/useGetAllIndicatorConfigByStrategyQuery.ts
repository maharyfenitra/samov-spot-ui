import { useGenericQuery } from "../../useGenericQuery";
import { IndicatorConfig } from "../types";
export const useGetAllIndicatorConfigByStrategyQuery = (id: number) => {
  return useGenericQuery(
    (data) => {
      const { data: dataResponse, ...rest } = data;
      return {
        data: (dataResponse?.data || null) as IndicatorConfig[],
        ...rest,
      };
    },

    `/indicator-configs/strategy/${id}`,
    `list-of-indicator-for-strategy-${id}`
  );
};
