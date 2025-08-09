"use client";

import { Box, FormSchema, PageTitle } from "@/lib/components";
import { useCreate } from "./hooks/useCreate";

export default function Page() {
  const { schema, handleSubmit, isSuccess } = useCreate();
  return (
    <Box>
      <PageTitle label={"Create new Strategy"} showBackButton={true} />
      <FormSchema
        schema={schema}
        onSubmit={handleSubmit}
        isSuccess={isSuccess}
      />
    </Box>
  );
}
