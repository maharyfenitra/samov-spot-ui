import { useRouter } from "next/navigation";
import { useGetAllQuery, SplToken } from "@/lib/api";
import { ColumnDefinition , DashboardActions} from "@/lib/components";

export const useDashboard = () => {
  const { data, refetch } = useGetAllQuery("tokens");
  const { push } = useRouter();
  const handleCreate = () => {
    push("/tokens/details");
  };

  const columns: ColumnDefinition<SplToken>[] = [
    {
      key: "name",
      header: "Token Name",
      render: (asset) => (
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span>
            <span style={{ color: "#94a3b8" }}>{asset.name}</span>
          </span>
        </div>
      ),
    },
    {
      key: "symbol",
      header: "Symbol",
      align: "left",
      render: (asset) => `${asset.symbol}`,
    },
    {
      key: "mint",
      header: "Mint Adress",
      align: "left",
      render: (asset) => `${asset.mint}`,
    },
    {
      key: "action",
      header: "Action",
      align: "left",
      render: (asset) => <DashboardActions module={"tokens"} id={asset.id} refetch={refetch} />,
    },
  ];

  return { handleCreate, data: data || [], columns };
};
