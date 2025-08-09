import { useCreateMutation } from "@/lib/api";
import { useSchema } from "./useSchema";
import { useRef } from "react";
import { FormSchemaRef } from "@/lib/components";
import { useParams } from "next/navigation";

export const useCreate = () => {
  const params = useParams();
  const strategyId = params.id;
  const { schema } = useSchema();
  const { mutateAsync, isSuccess } = useCreateMutation("indicator-configs");
  const formRef = useRef<FormSchemaRef>(null);
  const handleCreate = async (formData: any) => {
    await mutateAsync({ ...formData, strategy_id: strategyId });
  };

  return { schema, handleCreate, formRef, strategyId, isSuccess };
};
