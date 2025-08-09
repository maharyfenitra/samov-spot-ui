"use client";
import { Box, FormSchema, PageTitle } from "@/lib/components";
import { useSchema } from "./hooks/useSchema";
import { useCreateMutation } from "@/lib/api";

export default function Page() {
  const { schema } = useSchema();
  const { mutateAsync, isSuccess } = useCreateMutation("token-pairs");
  return (
    <Box>
      <PageTitle label="ADD New Token Pair" showBackButton={true} />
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
