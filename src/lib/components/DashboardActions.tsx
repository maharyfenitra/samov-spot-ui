"use client";

import { useDeleteMutation } from "@/lib/api";
import { FiSettings, FiEdit } from "react-icons/fi";
import { MenuButton } from "@/lib/components";
import { useRouter } from "next/navigation";
import { ModuleType } from "@/lib/api";

export function DashboardActions({
  id,
  module,
  refetch,
}: {
  id: number;
  module: ModuleType;
  refetch: () => void;
}) {
  const { push } = useRouter();
  const { mutateAsync } = useDeleteMutation(module, id);

  const handleEdit = () => {
    // implémente la logique d'édition ici
    push(`/${module}/details/${id}`);
  };

  const handleDelete = async () => {
    await mutateAsync({});
    refetch();
  };

  return (
    <MenuButton
      variant="trading"
      triggerIcon={<FiSettings />}
      items={[
        { label: "Edit", icon: <FiEdit />, action: handleEdit },
        { label: "Delete", action: handleDelete, danger: true },
      ]}
    />
  );
}
