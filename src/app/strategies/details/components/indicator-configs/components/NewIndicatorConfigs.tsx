import { useState } from "react";
import { Button, FormSchema, Popup , Badge} from "@/lib/components";
import { useCreate } from "../hooks/useCreate";

export const NewIndicatorConfig = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const { schema, handleCreate, formRef, isSuccess } = useCreate();

  return (
    <div>
      <Badge onClick={() => setIsPopupOpen(true)}>Add Indicator</Badge>

      <Popup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        title="Add Indicator"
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
          onSubmit={handleCreate}
          columns={2}
          displaySubmitButton={false}
          ref={formRef}
          isSuccess={isSuccess}
        />
      </Popup>
    </div>
  );
};
