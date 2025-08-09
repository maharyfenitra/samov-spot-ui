import { FormSchemaType } from "@/lib/components";
import { useGetAllQuery, TokenPair } from "@/lib/api";
export const useSchema = (defaultValue?: TokenPair) => {
  const { data } = useGetAllQuery("tokens");
  const options = (data || []).map((token) => ({
    value: token.id,
    label: token.symbol,
  }));

  const schema: FormSchemaType = {
    fields: [
      {
        name: "symbol",
        fieldType: "text",
        label: "Symbol",
        required: true,
        defaultValue: defaultValue?.symbol || ''
      },
      {
        name: "description",
        fieldType: "text",
        label: "Description",
        required: true,
        defaultValue: defaultValue?.description || ''
      },
      {
        name: "base_token_id",
        fieldType: "select",
        label: "Base",
        required: true,
        options,
        defaultValue: defaultValue?.base_token_id
      },
      {
        name: "quote_token_id",
        fieldType: "select",
        label: "Quote",
        required: true,
        options,
        defaultValue: defaultValue?.quote_token_id
      },
    ],
  };
  return { schema };
};
