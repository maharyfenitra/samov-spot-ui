import { useParams } from "next/navigation";
import { useSchema } from "./useSchema";
import { useCreateMutation } from "@/lib/api";
import { useSocket, useCreateOrSaveBacktestParameters, useGetOneQuery } from "@/lib/api";
import { useState } from "react";

export const useStrategy = () => {
 
  const [portfolioStatus, setPortfolioStatus] = useState()
  const { mutateAsync: saveBacktestParams} = useCreateOrSaveBacktestParameters()
  const [isRunning, setIsRunning] = useState(false);
  const { sendMessage } = useSocket("ROOM1", (response) => {
    const data = JSON.parse(response);
   
    if (data["type"] == "start_test" && data["value"] == true) {
      setIsRunning(true);
      //console.log(data)
    }

    if (data["type"] == "end_test" && data["value"] == true) {
      setIsRunning(false);
      //console.log(data)
    }

    if (data["type"] == "portfolio_status"){
      setPortfolioStatus(data["value"])
      
    }
    
  });

  const params = useParams();
  const id = params.id;
  
  const { mutateAsync, isPending, isSuccess } = useCreateMutation("run-test");
  const { data: defaultBacktestSettings } = useGetOneQuery("backtest-parameters", Number(id) )

  console.log(defaultBacktestSettings)
  const { schema } = useSchema(defaultBacktestSettings);

  const hanldeSubmit = async (formData: any) => {
    await mutateAsync({ ...formData, strategy_id: Number(id) });
  };

  const handleSendMessage = async (formData: any) => {
    console.log("SAve parames")
    await saveBacktestParams({ ...formData, strategy_id: Number(id), start_date: formData?.start, end_date: formData?.end})
    sendMessage({ ...formData, strategy_id: Number(id) });
  };
  return {
    schema,
    isPending,
    isSuccess,
    hanldeSubmit,
    sendMessage,
    handleSendMessage,
    portfolioStatus,
    isRunning,
    defaultBacktestSettings
  };
};
