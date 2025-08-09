import { FormSchemaType } from '@/lib/components';
import { SplToken } from '@/lib/api';



export const useSchema = (value? : SplToken) => {
    
    const schema: FormSchemaType = {
        fields: [
            {
                name: "symbol",
                fieldType: 'text',
                label: 'Symbol',
                required: true,
                placeholder: 'Spl Token Symbol',
                defaultValue: value?.symbol || ""
            },
            {
                name: "name",
                fieldType: 'text',
                label: 'Name',
                required: true,
                placeholder: 'Spl Token Name',
                defaultValue: value?.name || ""
            },
            {
                name: "description",
                fieldType: 'textarea',
                label: 'Description',
                defaultValue: value?.description || ""

            },
            {
                name: "mint",
                fieldType: 'text',
                label: 'Mint',
                required: true,
                placeholder: 'So11111111111111111111111111111111111111112',
                defaultValue: value?.mint || ""

            },
            {
                name: "decimal",
                fieldType: 'text',
                type: 'number',
                label: 'Decimal',
                required: true,
                placeholder: '9',
                defaultValue: value?.decimal || 0

            },
        ],

        submitText: 'Save Token'
    };

    return {
        schema
    }
}
