"use client"
import { PageTitle, Box, Button, Table } from "@/lib/components";
import { useRouter } from "next/navigation";
import { useGetAllQuery } from "@/lib/api";
import { useDashboard } from "./hooks/useDashboard";

export default function Page() {
   const {handleCreate, data, columns} = useDashboard()
  return (
    <Box>
      <PageTitle
        label={"List of Token Pairs"}
        actions={<Button onClick={handleCreate}>Create</Button>}
      />
      <Table columns={columns} data={data} />
    </Box>
  );
}
