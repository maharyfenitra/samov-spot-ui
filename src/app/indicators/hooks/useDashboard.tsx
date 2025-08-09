"use client"
import { useRouter } from "next/navigation";
import { useGetAllQuery } from "@/lib/api";
import { ColumnDefinition, DashboardActions } from "@/lib/components";
import { Indicator } from "@/lib/api";
export const useDashboard = () => {
  const { push } = useRouter();
  const { data, refetch } = useGetAllQuery("indicators");

  const columns: ColumnDefinition<Indicator>[] = [
    {
      key: "name",
      header: "Name",
      render: (indicator) => (
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span>
            <span style={{ color: "#94a3b8" }}>{indicator.name}</span>
          </span>
        </div>
      ),
    },
    {
      key: "description",
      header: "Description",
      align: "left",
      render: (indicator) => `${indicator.name}`,
    },

    {
      key: "action",
      header: "Action",
      align: "left",
      render: (indicator) => (
        <DashboardActions
          module={"indicators"}
          id={indicator.id}
          refetch={refetch}
        />
      ),
    },
  ];
  const handleCreate = () => {
    push("/indicators/details");
  };
  return { handleCreate, data: data || [], columns };
};
