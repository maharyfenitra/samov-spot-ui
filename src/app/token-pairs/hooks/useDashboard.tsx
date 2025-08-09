
import { useRouter } from "next/navigation";
import { useGetAllQuery, TokenPair } from "@/lib/api";
import { ColumnDefinition, DashboardActions } from "@/lib/components";
export const useDashboard = () => {
    const {push} = useRouter()
    const { data, refetch } = useGetAllQuery("token-pairs")
    console.log(data)
    const handleCreate = () => {
        push("/token-pairs/details")
    }

    const columns: ColumnDefinition<TokenPair>[] = [
        {
          key: "name",
          header: "Pair",
          render: (pair) => (
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span>
                <span style={{ color: "#94a3b8" }}>{pair.symbol}</span>
              </span>
            </div>
          ),
        },
        {
          key: "base",
          header: "Base",
          align: "left",
          render: (pair) => `${pair.base_symbol}`,
        },
        {
          key: "quote",
          header: "Quote",
          align: "left",
          render: (pair) => `${pair.quote_symbol}`,
        },
        {
          key: "action",
          header: "Action",
          align: "left",
          render: (asset) => <DashboardActions module={"token-pairs"} id={asset.id} refetch={refetch} />,
        },
      ];
    
      return { handleCreate, data: data || [], columns };
}