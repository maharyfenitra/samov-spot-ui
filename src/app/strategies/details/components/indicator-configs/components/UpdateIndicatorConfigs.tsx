import { useState } from "react";
import { Button, FormSchema, Popup, Badge } from "@/lib/components";
import { useUpdate } from "../hooks/useUpdate";
import { IndicatorConfig } from "@/lib/api";
import { FaTrash } from "react-icons/fa";

export const UpdateIndicatorConfig = ({
  indicatorConfig,
}: {
  indicatorConfig: IndicatorConfig;
}) => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const { schema, handleUpdate, handleDelete, formRef, isSuccess } =
    useUpdate(indicatorConfig);

  return (
    <div>
      <Badge onClick={() => setIsPopupOpen(true)}>
        {indicatorConfig.name}_{indicatorConfig.timeframe}_
        {indicatorConfig.period}
      </Badge>{" "}
      <Badge
        onClick={handleDelete}
        theme="error"
        children={
          <span>
            <FaTrash size={9} />
          </span>
        }
      />
      <Popup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        title="Update Indicator"
        variant="default"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsPopupOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                formRef.current?.submitForm();
              }}
            >
              Confirm
            </Button>
          </>
        }
      >
        <FormSchema
          schema={schema}
          onSubmit={handleUpdate}
          columns={2}
          displaySubmitButton={false}
          ref={formRef}
          isSuccess={isSuccess}
        />
      </Popup>
    </div>
  );
};
