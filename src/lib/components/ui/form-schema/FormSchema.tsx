"use client";
import React, {
  useImperativeHandle,
  useRef,
  forwardRef,
  FormEvent,
} from "react";
import styles from "./FormSchema.module.css";
import { Alert } from "../alert";
import { InputField } from "../input";
import { SelectField } from "../select";
import { TextAreaField } from "../texarea";
import { DatePicker } from "../date-picker";
import {
  useFormSchema,
  FieldType,
  FieldConfig,
  FormSchemaType,
} from "./useFormSchema";

import { Spinner } from "../spinner";

// Type des composants par défaut
const defaultComponents: { [key in FieldType]?: React.FC<FieldConfig | any> } =
  {
    text: InputField,
    select: SelectField,
    date: DatePicker,
    textarea: TextAreaField,
  };

// Props du formulaire
interface FormSchemaProps {
  schema: FormSchemaType;
  isSuccess?: boolean;
  disabledSubmit?: boolean;
  onSubmit: (data: Record<string, any>) => void;
  columns?: 1 | 2 | 3 | 4;
  defaultValues?: Record<string, any>;
  components?: {
    [key in FieldType]?: React.FC<FieldConfig | any>;
  };
  displaySubmitButton?: boolean;
}

// Ce que le parent peut faire via le ref
export interface FormSchemaRef {
  submitForm: () => void;
}

// Composant principal avec ref exposé
export const FormSchema = forwardRef<FormSchemaRef, FormSchemaProps>(
  (
    {
      schema,
      onSubmit,
      columns = 1,
      components = defaultComponents,
      isSuccess,
      displaySubmitButton = true,
      disabledSubmit = false,
    },
    ref
  ) => {
    const formRef = useRef<HTMLFormElement>(null);
    
    const { errors, validateForm, handleChange, getCurrentData } =
      useFormSchema(schema, formRef);

    const handleSubmit = async (e: FormEvent) => {
      e.preventDefault();
      const isValid = validateForm();
      if (!isValid) return;

      try {
        await onSubmit(getCurrentData());
      } catch (error) {
        console.error("Submission error:", error);
      }
    };

    useImperativeHandle(ref, () => ({
      submitForm: () => {
        const isValid = validateForm();
        if (!isValid) return;
        onSubmit(getCurrentData());
      },
    }));

    return (
      <>
        {Object.keys(errors).length > 0 && (
          <Alert
            type="error"
            message="Please fill out all required fields before submitting the form."
          />
        )}

        {isSuccess && <Alert message="The item was registered successfully" />}

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          onChange={handleChange}
          className={`${styles.form} ${styles[`cols${columns}`]} ${
            schema.formClassName || ""
          }`}
        >
          {schema.fields.map((field, index) => {
            const FieldComponent = components[field.fieldType];
            return FieldComponent ? (
              <div key={index}>
                <FieldComponent
                  {...field}
                  error={errors[field.name] || false}
                />
              </div>
            ) : (
              <div key={index} className={styles.error}>
                Missing component for type: {field.fieldType}
              </div>
            );
          })}
          {displaySubmitButton && (
            <div className={styles.parentSubmitButton}>
              <button
                type="submit"
                className={styles.submitButton}
                disabled={disabledSubmit}
              >
                {schema.submitText || "Submit"}
                
              </button>
              {disabledSubmit && <Spinner />}
            </div>
          )}
        </form>
      </>
    );
  }
);

FormSchema.displayName = "FormSchema";
