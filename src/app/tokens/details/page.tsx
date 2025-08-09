"use client";
import {
  InputField,
  TextAreaField,
  Box,
  SelectField,
  FormSchema,
  PageTitle,
} from "@/lib/components";
import { useSchema } from "./hooks/useSchema";
import { useCreateMutation } from "@/lib/api";
import { useEffect } from "react";

export default function Page  () {
  const { schema } = useSchema();
  const { mutateAsync, isSuccess } = useCreateMutation("tokens");
  useEffect(() => {}, [isSuccess]);
  return (
    <>
      <Box>
        <PageTitle label="Add spl token" showBackButton={true} />
        <FormSchema
          schema={schema}
          onSubmit={async (data) => {
            await mutateAsync(data);
          }}
          components={{
            text: InputField,
            select: SelectField,
            textarea: TextAreaField,
          }}
          isSuccess={isSuccess}
          columns={2}
        />
      </Box>
    </>
  );
};

