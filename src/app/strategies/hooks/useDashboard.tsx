"use client"
import { Strategy,useGetAllQuery } from "@/lib/api";
import { ColumnDefinition, DashboardActions } from "@/lib/components";
import { useRouter } from "next/navigation";
export const useDashboard = () => {
  const { data, refetch } = useGetAllQuery("strategies");
  const { push } = useRouter();
  const handleCreate = () => {
    push("strategies/details/");
  };

  const columns: ColumnDefinition<Strategy>[] = [
    {
      key: "name",
      header: "Name",
      render: (strategy) => (
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span>
            <span style={{ color: "#94a3b8" }}>{strategy.name}</span>
          </span>
        </div>
      ),
    },
    
    {
      key: "action",
      header: "Action",
      align: "right",
      render: (strategy) => (
        <DashboardActions
          module={"strategies"}
          id={strategy.id}
          refetch={refetch}
        />
      ),
    },
  ];

  return { handleCreate, data: data || [], columns };
};
