"use client"
import { useState } from "react";

export const useFormSchema = (
  schema: FormSchemaType,
  formRef: React.RefObject<HTMLFormElement | null>
) => {
  const initData = () => {
    // eslint-disable-next-line
    const initialData: Record<string, any> = {};
    Object.entries(schema.fields).forEach(([name, config]) => {
      initialData[name] = config.defaultValue ?? "";
    });
    return initialData;
  };
  
  // eslint-disable-next-line
  const [formData, setFormData] = useState<Record<string, any>>(initData);

  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const getCurrentData = () => {
    const data = new FormData(formRef.current!);
    // eslint-disable-next-line
    const newData: Record<string, any> = {};
    for (const [key, val] of data.entries()) {
      newData[key] = val;
    }
    return newData
  }

  const validateForm = () => {
    const newErrors: Record<string, boolean> = {};
    const data = getCurrentData()
    schema.fields.forEach((field) => {
      if (field.required && !data[field.name]) {
        newErrors[field.name] = true;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  
  const handleChange = () => {
    
    const newData = getCurrentData()
    //console.log(newData)
    setFormData(newData);

  };

  return {
    handleChange,
    validateForm,
    formData,
    errors,
    getCurrentData
  };
};

export type FieldType = "text" | "select" | "checkbox" | "textarea" | "date";

export interface FieldConfig {
  key?: string;
  name: string;
  fieldType: FieldType;
  type?: string;
  label: string;
  defaultValue?: any;
  options?: any[];
  placeholder?: string;
  required?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export type FormSchemaType = {
  fields: FieldConfig[];
  submitText?: string;
  formClassName?: string;
};
