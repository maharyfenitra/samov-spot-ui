import { useUpdateMutation } from "@/lib/api";
import { useParams, useRouter } from "next/navigation";
export const useDuplicate = () => {
  const { push } = useRouter();
  const params = useParams();
  const id = params.id;
  const { mutateAsync } = useUpdateMutation("duplicate-strategy", Number(id));

  const handleDuplicate = async () => {
    await mutateAsync({}).then((data) => {
      push(`/strategies/details/${data?.id}`);
      console.log(data);
    });
  };

  return { handleDuplicate };
};
