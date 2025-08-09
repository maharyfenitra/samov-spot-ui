"use client";
import { FormSchema, Separator, Tab, List } from "@/lib/components";
import {
  useGetOneQuery,
  useUpdateMutation,
  useGetAllIndicatorConfigByStrategyQuery,
  IndicatorConfig,
} from "@/lib/api";
import { useParams } from "next/navigation";
import { useSchema } from "./useSchema";
import Editor from "@monaco-editor/react";
import { useEffect, useState } from "react";
import { NewIndicatorConfig } from "../components/indicator-configs/components/NewIndicatorConfigs";
import { UpdateIndicatorConfig } from "../components/indicator-configs/components/UpdateIndicatorConfigs";
import { StrategyTest } from "../components/strategy-test/StrategyTest";

export const useUpdate = () => {
  const params = useParams();
  const id = params.id;
  const { data } = useGetOneQuery("strategies", Number(id));
  const { data: indicatorConfigs } = useGetAllIndicatorConfigByStrategyQuery(
    Number(id)
  );
 
  const { mutateAsync, isSuccess } = useUpdateMutation(
    "strategies",
    Number(id)
  );
  const { schema } = useSchema(data);
  const [scriptValue, setScriptValue] = useState<string | undefined>(
    data?.script || "# Write the trading logic here"
  );

  const handleScriptChange = (value: string | undefined) => {
    setScriptValue(value);
  };

  useEffect(() => {
    setScriptValue(data?.script || "# Write the trading logic here");
  }, [data]);

  const tradingData: { id: string; label: React.ReactNode }[] = [
    ...(indicatorConfigs || []).map(
      (indicatorConfig: IndicatorConfig, index) => {
        return {
          id: String(index),
          label: <UpdateIndicatorConfig indicatorConfig={indicatorConfig} />,
        };
      }
    ),
    { id: "4", label: <NewIndicatorConfig /> },
  ];

  const tabs: Tab[] = [
    {
      id: "parameter",
      label: "Parameters",
      content: (
        <>
          <Separator label="Indicators" />
          <List items={tradingData} direction="horizontal" />
          <FormSchema
            schema={schema}
            onSubmit={async (formData) => {
              await mutateAsync({ ...formData, script: scriptValue });
            }}
            isSuccess={isSuccess}
          />
        </>
      ),
    },
    {
      id: "script",
      label: "Script",
      content: (
        <Editor
          value={scriptValue}
          height="65vh"
          defaultLanguage="python"
          onChange={handleScriptChange}
          theme="vs-dark"
        />
      ),
    },
    {
      id: "test",
      label: "Test",
      content: <StrategyTest />,
    },
  ];

  return { tabs };
};
