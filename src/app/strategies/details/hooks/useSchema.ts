import { FormSchemaType } from "@/lib/components/ui";
import { Strategy } from "@/lib/api";

export const useSchema = (defaultValue?: Strategy) =>{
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
       submitText: "Save"
     };
     return { schema };
}