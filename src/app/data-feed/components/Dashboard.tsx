import { PageTitle, Box, FormSchema } from "@/lib/components";
import { useDashboard } from "../hooks/useDashboard";
export const Dashboard = () => {
  const { schema, handleSubmit, isSuccess, isPending } = useDashboard();
  return (
    <>
      <Box>
        <PageTitle label="DATA FEED" />

        <FormSchema
          schema={schema}
          onSubmit={handleSubmit}
          columns={2}
          isSuccess={isSuccess}
          disabledSubmit={isPending}
        />
      </Box>
    </>
  );
};
