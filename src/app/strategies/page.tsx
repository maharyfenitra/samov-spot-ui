"use client";
import { Box, Button, PageTitle, Table } from "@/lib/components";
import { useData } from "./useData";
import { useDashboard} from "./hooks/useDashboard"

export default function () {
  const {handleCreate, data, columns} = useDashboard()
  return (
    <>
      <Box>
        <PageTitle
          label={"Strategies list"}
          actions={<Button onClick={handleCreate}>Create</Button>}
        />
        <Table columns={columns} data={data}>
          
        </Table>
      </Box>
    </>
  );
}

const TradingDashboard = () => {
  const { columns, assets } = useData();
  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "1rem" }}>
      <Table
        columns={columns}
        data={assets}
        rowVariant={(asset) => asset.type}
        rowState={(asset) => (asset.change24h >= 0 ? "positive" : "negative")}
        gridEffect={true}
        className="mt-4"
      />
    </div>
  );
};
