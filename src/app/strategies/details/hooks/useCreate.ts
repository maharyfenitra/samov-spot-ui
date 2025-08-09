
import { useSchema } from "./useSchema";
import { useCreateMutation } from "@/lib/api";
export const useCreate = () => {
  const { schema } = useSchema();
  
  const { mutateAsync, isSuccess} = useCreateMutation("strategies")
  const handleSubmit = async (formData: any) => {
    await mutateAsync(formData)
  };
  return { schema, handleSubmit, isSuccess };
};
