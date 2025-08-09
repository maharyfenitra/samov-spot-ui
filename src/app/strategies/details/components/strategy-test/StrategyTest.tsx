"use client";
import {
  Grid,
  GridItem,
  Accordion,
  FormSchema,
  Panel,
  Tabs,
} from "@/lib/components";
import { useStrategy } from "./hooks/useStrategyTest";
import { Execution } from "./components/Execution";
import { Orders } from "./components/Orders";
import { Logs } from "./components/Logs";
import { WsChat} from "./components/WsChat"

export const StrategyTest = () => {
  const { schema, handleSendMessage,sendMessage, isSuccess, isRunning, portfolioStatus } = useStrategy();
  return (
    <>
      <Tabs
        variant="simple"
        tabs={[
          {
            id: "parameters",
            label: "Parameters",
            content: (
              <FormSchema
                schema={schema}
                onSubmit={handleSendMessage}
                columns={2}
                isSuccess={isSuccess}
                disabledSubmit={isRunning}
              />
            ),
          },
          {
            id: "test",
            label: "Execution",
            content: <Execution portfolioStatus={portfolioStatus}/>,
          },
          {
            id: "orders",
            label: "Orders",
            content: <Orders/>,
          },
          
          {
            id: "graph",
            label: "Graph",
            content: <></>,
          },
          {
            id: "logs",
            label: "Logs",
            content: <Logs/>,
          },
          
          {
            id: "wsChat",
            label: "wsChat",
            content: <WsChat/>,
          },
        ]}
      ></Tabs>
    </>
  );
};
