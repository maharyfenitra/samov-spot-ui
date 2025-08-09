import { FormSchemaType } from "@/lib/components";
import { useGetAllQuery } from "@/lib/api";
export const useSchema = () => {
  const { data } = useGetAllQuery("token-pairs");
  const options = (data || []).map((pair) => ({
    value: pair.id,
    label: pair.symbol,
  }));

  const { data: timeframes } = useGetAllQuery("timeframes");

  const timeframeOptions = (timeframes || []).map((timeframe) => ({
    label: timeframe,
    value: timeframe,
  }));

  const schema: FormSchemaType = {
    fields: [
      {
        name: "pair_id",
        fieldType: "select",
        label: "Token Pair",
        required: true,
        options,
      },
      {
        name: "timeframe",
        fieldType: "select",
        label: "Timeframe",
        required: true,
        options: timeframeOptions
      },
      {
        name: "start",
        fieldType: "text",
        type: "datetime-local",
        label: "Start",
        required: true,
        options,
      },
      {
        name: "end",
        fieldType: "text",
        type: "datetime-local",
        label: "End",
        required: true,
        options,
      },
    ],
    submitText: "Fetch data"
  };
  return { schema };
};
