import { FormSchemaType } from "@/lib/components";
import { Indicator } from "@/lib/api";
export const useSchema = (defaultValue?: Indicator) => {
  
  const schema: FormSchemaType = {
    fields: [
    
      {
        name: "name",
        fieldType: "text",
        type: "text",
        label: "Name",
        required: true,
        defaultValue: defaultValue?.name
      
      },
      {
        name: "description",
        fieldType: "textarea",
        label: "Description",
        defaultValue: defaultValue?.description

      },
    ],
  };
  return { schema };
};
