"use client"
import { Box, FormSchema, PageTitle } from "@/lib/components";
import { useSchema } from "../hooks/useSchema";
import { useParams } from "next/navigation";
import { useGetOneQuery, useUpdateMutation } from "@/lib/api";

export default function Page() {
   const params = useParams();
      const id = params.id;
      const { data } = useGetOneQuery("token-pairs", Number(id))
      const { schema } = useSchema(data)
      const { mutateAsync, isSuccess } = useUpdateMutation("token-pairs", Number(id))
  return (
    <Box>
      <PageTitle label={"Edit pair"} showBackButton/>
      <FormSchema
              schema={schema}
              onSubmit={async (formData) => {
                await mutateAsync(formData);
              }}
              isSuccess={isSuccess}
              columns={2}
            />
    </Box>
  );
}
