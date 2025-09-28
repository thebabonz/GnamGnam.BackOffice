import { useField, useFormikContext } from 'formik';
import {
  FormControl,
  InputLabel,
  Select as MUISelect,
  SelectChangeEvent,
  SelectProps,
  TextField,
} from '@mui/material';
import { ChangeEvent } from 'react';
import { getNestedProperty } from 'utilities/funcUtils';

type PropsType = SelectProps & {
  name: string;
  label: string;
  value?: string;
  disabled?: boolean;
  readOnly?: boolean;
  hideErrorMsg?: boolean;
  hideTooltip?: boolean;
  onChange?: (val: any) => void;
  children?: React.ReactNode;
};

export default ({
  name,
  label,
  value,
  disabled,
  onChange = undefined,
  children = null,
  ...other
}: PropsType) => {
  const [field, meta, helpers] = useField(name);
  const { errors } = useFormikContext<any>();
  const error = getNestedProperty(errors, name);

  // console.log(name + ' meta', meta);
  const onSelectChanged = (e: ChangeEvent<any>) => {
    const val = e.target.value ?? "";
    onChange?.(val);
    return helpers.setValue(val);
  };

  /* return (
    <FormControl fullWidth>
      <InputLabel>{label}</InputLabel>
      <MUISelect
        {...field}
        fullWidth
        placeholder={placeholder}
        variant="outlined"
        onChange={(e) => onSelectChanged(e)}
        error={errors[name] != null && errors[name] != ''}
        // readOnly={readOnly}
        // helperText={error ? error?.message : helperText}
        {...other}
      />
    </FormControl>
  ); */

  return (
    <TextField
      variant='outlined'
      select
      disabled={disabled}
      fullWidth
      label={label}
      value={value ?? ""}
      onChange={(e) => onSelectChanged(e)}
      error={error != null && error != ''}
      helperText={error as string}>
      {children}
    </TextField>
  );

  {
    /* <MUISelect
        {...field}
        fullWidth
        label={label}
        placeholder={placeholder}
        variant='outlined'
        onChange={(e) => onSelectChanged(e)}
        error={errors[name] != null && errors[name] != ''}
        // readOnly={readOnly}
        // helperText={error ? error?.message : helperText}
        {...other}
      /> */
  }

  {
    /* <Form.FloatingLabel controlId={`${name}-controlid`} label={placeholder} className=''>
    <Form.Control
      disabled={disabled}
      {...field}
      type={type === InputTypeEnum.TEXTAREA ? InputTypeEnum.TEXT : type}
      as={type === InputTypeEnum.TEXTAREA ? 'textarea' : undefined}
      rows={type === InputTypeEnum.TEXTAREA ? 3 : undefined}
      name={name}
      placeholder={placeholder}
      readOnly={readOnly}
      value={meta.value ?? ''}
      onBlur={() => {
        helpers.setTouched(true);
      }}
      onChange={(e) => onChange(e)}
      className={clsx('input', {
        // 'text-uppercase': formik.values[name],
        'validation-error-border': meta.error,
      })}
    />
  </Form.FloatingLabel> */
  }
};
