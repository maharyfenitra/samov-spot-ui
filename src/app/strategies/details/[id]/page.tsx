"use client";
import { Box, PageTitle, Tabs, Button } from "@/lib/components";
import { useUpdate } from "../hooks/useUpdate";
import { FaCircle } from "react-icons/fa";
import { FaClone } from "react-icons/fa";
import { useDuplicate } from "../hooks/useDuplicate";

export default function Page() {
  const { tabs } = useUpdate();
  const { handleDuplicate } = useDuplicate();

  return (
    <>
      <Box>
        <PageTitle
          label="Edit strategy"
          showBackButton={true}
          actions={
            <>
              <Button
                variant="success"
                icon={FaClone}
                size="small"
                onClick={handleDuplicate}
              >
                Duplicate
              </Button>
              <Button variant="danger" icon={FaCircle} size="small">
                Live
              </Button>
            </>
          }
        />
        <Tabs
          tabs={tabs}
          variant="trading"
          className="mt-4"
          defaultActiveTab="script"
        />
      </Box>
    </>
  );
}
