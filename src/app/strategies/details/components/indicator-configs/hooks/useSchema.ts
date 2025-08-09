import { FormSchemaType } from "@/lib/components";
import { IndicatorConfig, useGetAllQuery } from "@/lib/api";

export const useSchema = (indicatorConfig?: IndicatorConfig) => {
    const { data: indicators } = useGetAllQuery("indicators")
    const { data: timeframes } = useGetAllQuery("timeframes")
    const indicatorOptions = (indicators  || []).map((indicator) =>({value: indicator.id, label: indicator.name}))
    const timeframeOption = (timeframes || []).map((timeframe) =>({value: timeframe, label: timeframe}))
    const schema: FormSchemaType = {
           fields: [
           
             {
               name: "indicator_id",
               fieldType: "select",
               type: "select",
               label: "Name",
               required: true,
               options: indicatorOptions,
               defaultValue: indicatorConfig?.indicator_id
               
             },
             {
               name: "timeframe",
               fieldType: "select",
               label: "Timeframe",
               options: timeframeOption,
               required: true,
               defaultValue: indicatorConfig?.timeframe
               
             },
             {
                name: "period",
                fieldType: "text",
                type: "number",
                label:"Period",
                required: true,
                defaultValue: indicatorConfig?.period
             },
              {
                name: "parameters",
                fieldType: "textarea",
                label:"Parameters",
                defaultValue: indicatorConfig?.parameters
                
             }
           ],
           submitText: "Save"
         };

         return { schema }
}