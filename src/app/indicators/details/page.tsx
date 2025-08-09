"use client";
import { Box, PageTitle, FormSchema } from "@/lib/components";
import { useSchema } from "./hooks/useSchema";
import { useCreateMutation } from "@/lib/api";
export default function () {
  const { schema } = useSchema();
  const { mutateAsync, isSuccess } = useCreateMutation("indicators");
  return (
    <Box>
      <PageTitle label={"Add NEW Indicator"} showBackButton={true} />
      <FormSchema
        schema={schema}
        onSubmit={async (formData) => {
          await mutateAsync(formData);
        }}
        isSuccess={isSuccess}
      />
    </Box>
  );
}
