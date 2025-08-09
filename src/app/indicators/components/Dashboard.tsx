"use client";
import { PageTitle, Box, Button, Table } from "@/lib/components";
import { useDashboard } from "../hooks/useDashboard";
export const Dashboard = () => {
  const { handleCreate, data, columns } = useDashboard();
  return (
    <>
      <Box>
        <PageTitle
          label="Indicators"
          actions={
            <Button variant="primary" onClick={handleCreate}>
              Create
            </Button>
          }
        />
        <Table columns={columns} data={data}/>
      </Box>
    </>
  );
};
