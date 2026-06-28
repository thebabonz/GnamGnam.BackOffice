import type { ReactNode} from 'react';
import type { ObjectSchema } from 'yup';
import type { FormikErrors, FormikValues, FormikHelpers} from 'formik';

import { useState } from 'react';
import { useFormik, FormikProvider } from 'formik';
/* 
type RenderHelpersPropsType<T extends object> = {
  handleSubmit: () => void;
  submitting: boolean;
  handleReset: () => void;
}; */

export type RenderHelpersPropsType<T extends FormikValues> = {
  values: T;
  errors: FormikErrors<T>;
  handleSubmit: () => void;
  submitting: boolean;
  handleReset: () => void;
  handleChange: {
    (e: React.ChangeEvent<any>): void;
    <T_1 = string | React.ChangeEvent<any>>(field: T_1): T_1 extends React.ChangeEvent<any>
      ? void
      : (e: string | React.ChangeEvent<any>) => void;
  };
  setFieldValue: (
    field: string,
    value: any,
    shouldValidate?: boolean,
  ) => Promise<FormikErrors<FormikValues>> | Promise<void>;
  setFieldError: (field: string, value: string | undefined) => void;
};

type PropsType<T extends object> = {
  children: (helpers: RenderHelpersPropsType<T>) => ReactNode;
  initialValues?: T;
  validationSchema?: () => ObjectSchema<T>;
  onSubmit: (values: T, formikHelpers: FormikHelpers<T>) => Promise<unknown>;
};

export default <T extends object>({
  children,
  initialValues,
  validationSchema,
  onSubmit,
}: PropsType<T>) => {
  const [submitting, setSubmitting] = useState(false);

  const formik = useFormik<T>({
    initialValues: initialValues ?? ({} as T),
    validationSchema: validationSchema?.(),
    enableReinitialize: true,
    validateOnChange: false,
    validateOnBlur: false,
    onSubmit: async (values, formikHelpers) => {
      setSubmitting(true);
      try {
        await onSubmit(values, formikHelpers);
      } catch (e) {
        console.warn('Submission error:', e)
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <FormikProvider value={formik}>
      {children({
        values: formik.values,
        errors: formik.errors,
        handleSubmit: () => formik.handleSubmit(),
        submitting,
        handleReset: () => formik.handleReset(null),
        handleChange: formik.handleChange,
        setFieldValue: formik.setFieldValue,
        setFieldError: formik.setFieldError,
      })}
    </FormikProvider>
  );
};
