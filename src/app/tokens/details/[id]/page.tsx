"use client"
import { Box, PageTitle, FormSchema, InputField, SelectField, TextAreaField } from "@/lib/components"
import { useUpdateMutation, useGetOneQuery } from "@/lib/api"
import { useSchema } from "../hooks/useSchema"
import { useParams } from 'next/navigation';
import { useEffect } from "react";

export default function () {
    const params = useParams();
    const id = params.id;
    const { data } = useGetOneQuery("tokens", Number(id))
    const { schema } = useSchema(data)
    const { mutateAsync, isSuccess } = useUpdateMutation("tokens", Number(id))

    useEffect(() => {
    }, [isSuccess])
    return <>
        <Box>
            <PageTitle label={"Edit spl token"} showBackButton={true} />
            <FormSchema
                schema={schema}
                onSubmit={async (data) => {

                    await mutateAsync(data)
                }
                }
                components={{
                    text: InputField,
                    select: SelectField,
                    textarea: TextAreaField
                }}
                isSuccess={isSuccess}
                columns={2}
            />
        </Box>
    </>

}