import { BacktestConfig, useGetAllQuery } from "@/lib/api";
import { FormSchemaType } from "@/lib/components";

export const useSchema = (defaultBacktestSettings?: BacktestConfig) => {
  const { data: pairs } = useGetAllQuery("token-pairs");
  const { data: timeframes } = useGetAllQuery("timeframes");
  const pairOptions = (pairs || []).map((pair) => ({
    label: pair.symbol,
    value: pair.id,
  }));
  const timeframeOptions = (timeframes || []).map((timeframe) => ({
    label: timeframe,
    value: timeframe,
  }));
  const schema: FormSchemaType = {
    fields: [
      {
        name: "pair_id",
        fieldType: "select",
        label: "Pair",
        required: true,
        options: pairOptions,
        defaultValue: defaultBacktestSettings?.pair_id
      },
      {
        name: "position_size",
        fieldType: "text",
        label: "Position size",
        required: true,
        defaultValue: defaultBacktestSettings?.position_size
      },
      {
        name: "timeframe",
        fieldType: "select",
        type: "date",
        label: "Timeframe",
        options: timeframeOptions,
        required: true,
        defaultValue: defaultBacktestSettings?.timeframe
      },
      {
        name: "capital",
        fieldType: "text",
        type: "text",
        label: "Capital",
        required: true,
        defaultValue: defaultBacktestSettings?.capital
      },
      {
        name: "start",
        fieldType: "text",
        type: "date",
        label: "Start",
        required: true,
        defaultValue: defaultBacktestSettings?.start_date
      },
      {
        name: "end",
        fieldType: "text",
        type: "date",
        label: "End",
        required: true,
        defaultValue: defaultBacktestSettings?.end_date
      },
      
    ],
    submitText: "Execute test",
  };
  return { schema };
};
