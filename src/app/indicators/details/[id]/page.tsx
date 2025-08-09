"use client";
import { PageTitle, Box, FormSchema } from "@/lib/components";
import { useSchema } from "../hooks/useSchema";
import { useGetOneQuery, useUpdateMutation } from "@/lib/api";
import { useParams } from "next/navigation";

export default function Page() {
  const params = useParams();
  const id = params.id;
  const { data } = useGetOneQuery("indicators", Number(id));
  const { schema } = useSchema(data);
  const { mutateAsync, isSuccess } = useUpdateMutation(
    "indicators",
    Number(id)
  );
  return (
    <>
      <Box>
        <PageTitle label="Edit indicator" showBackButton={true} />
        <FormSchema
          schema={schema}
          onSubmit={async (formData) => {
            await mutateAsync(formData);
          }}
          isSuccess={isSuccess}
        />
      </Box>
    </>
  );
}
