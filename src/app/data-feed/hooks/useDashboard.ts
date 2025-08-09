import { useCreateMutation } from "@/lib/api";
import { useSchema } from "./useSchema";
export const useDashboard = () => {
  const { mutateAsync, isSuccess, isPending } = useCreateMutation("data-feed");
  const { schema } = useSchema();
  const handleSubmit = async (data: any) => {
    await mutateAsync(data);
  };
  return { schema, handleSubmit, isSuccess , isPending};
};
