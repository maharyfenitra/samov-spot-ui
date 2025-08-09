import { useUpdateMutation, useDeleteMutation } from "@/lib/api";
import { useSchema } from "./useSchema";
import { useRef } from "react";
import { FormSchemaRef } from "@/lib/components";
import { IndicatorConfig } from "@/lib/api";

export const useUpdate = (indicatorConfig: IndicatorConfig) => {
  
  const { schema } = useSchema(indicatorConfig);
  const { mutateAsync, isSuccess } = useUpdateMutation("indicator-configs", indicatorConfig.id);
  const { mutateAsync: deleteAsync } = useDeleteMutation("indicator-configs", indicatorConfig.id)
  const formRef = useRef<FormSchemaRef>(null);
  const handleUpdate = async (formData: any) => {
    await mutateAsync({ ...formData, strategy_id: indicatorConfig.strategy_id });
  };

  const handleDelete = async () => {
    deleteAsync({})
  }
  return { schema, handleUpdate, formRef, isSuccess, handleDelete };
};
