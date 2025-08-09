"use client";

import { Button, Box, PageTitle } from "@/lib/components";
import { useDashboard } from "../hooks/useDashboard";
import { Table } from "@/lib/components";
export const Dashboard = () => {
  const { handleCreate, data, columns } = useDashboard();
  return (
    <>
      <Box>
        <PageTitle
          label="List of supported tokens"
          actions={
            <Button variant="primary" onClick={handleCreate}>
              Create
            </Button>
          }
        />
        <Table columns={columns} data={data} />
      </Box>
    </>
  );
};
