import clsx from 'clsx';
// import InfoTooltip from './InfoTooltip';
import { ChangeEventHandler, useEffect, useState } from 'react';
import { useField, useFormikContext } from 'formik';
// import FormErrorMessage from './FormErrorMessage';
// import { useAppStore } from 'store/appStore';
import { IconButton, InputAdornment, TextField, TextFieldProps } from '@mui/material';
import Icon from '../Icon';
import { InputTypeEnum } from 'types/form';

type PropsType = TextFieldProps & {
  name: string;
  label: string;
  placeholder?: string;
  type?: InputTypeEnum;
  disabled?: boolean;
  readOnly?: boolean;
  alphaNumericOnly?: boolean;
  hideErrorMsg?: boolean;
  hideTooltip?: boolean;
  suffix?: any;
  valueForEmptyLabel?: string | number | null | undefined;
  onInputChanged?: (val: string) => any;
};
// interface TextPropsType extends PropsType {
//   type: InputTypeEnum.TEXT | InputTypeEnum.TEXTAREA | undefined;
//   alphaNumericOnly?: boolean;
// }
//
// interface NumberPropsType extends PropsType {
//   type: InputTypeEnum.NUMBER;
// }
//
// interface DatePropsType extends PropsType {
//   type: InputTypeEnum.DATE;
// }
//

// const ALPHANUMERIC_REGEX = /[^a-z0-9]/gi;
const ALPHANUMERIC_REGEX = /[^a-z0-9]/gi;
// const TEXT_REGEX = /[^a-zA-Z0-9\\" \\"'?!_-.,;:€$]/gi;
// const TEXT_REGEX = /[^a-zA-Z0-9\\" \\"'?!_-.,;:€$]/gi;
const TEXT_REGEX = /[^a-zA-Z0-9\\ \\_.\-,;:']/gi;
export default ({
  name,
  label,
  placeholder,
  type = InputTypeEnum.TEXT,
  disabled = false,
  readOnly = false,
  alphaNumericOnly = false,
  hideErrorMsg = false,
  hideTooltip = false,
  suffix = undefined,
  valueForEmptyLabel = 0,
  onInputChanged = undefined,
  ...other
}: PropsType) => {
  const [field, meta, helpers] = useField(name);
  const { errors } = useFormikContext<any>();
  const [internalType, setInternalType] = useState<InputTypeEnum>();
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false);

  useEffect(() => {
    // MEMO: Messo per gestione toggle visibilità su password
    setInternalType(type);
    setPasswordVisible(false);
  }, [type]);

  const onPasswordToggle = () => {
    if (passwordVisible) {
      setInternalType(type);
    } else {
      setInternalType(InputTypeEnum.TEXT);
    }
    setPasswordVisible(!passwordVisible);
  };

  // console.log(name + ' meta', meta);
  const onChange: ChangeEventHandler<any> = (e) => {
    let checkRegEx: RegExp | null = null;
    if (type === InputTypeEnum.TEXT || type === InputTypeEnum.TEXTAREA) {
      if (alphaNumericOnly) {
        checkRegEx = ALPHANUMERIC_REGEX;
      } else {
        // MEMO: Per il momento disabilito il check regex di default
        // checkRegEx = TEXT_REGEX;
      }
    }

    if (checkRegEx != null) {
      e.target.value = e.target.value.replace(checkRegEx, '');
    }
    let val = e.target.value;
    if (type === InputTypeEnum.NUMBER && val != '') {
      val = Number(e.target.value);
    }
    onInputChanged?.(val);
    return helpers.setValue(val);
  };

  return (
    <TextField
      {...field}
      fullWidth
      label={label}
      placeholder={placeholder}
      value={
        (type === InputTypeEnum.NUMBER && field.value === valueForEmptyLabel ? '' : field.value) ??
        ''
      }
      // as={type === InputTypeEnum.TEXTAREA ? 'textarea' : undefined}
      rows={type === InputTypeEnum.TEXTAREA ? 3 : undefined}
      disabled={disabled}
      onChange={(e) => onChange(e)}
      type={internalType}
      InputProps={{
        endAdornment:
          type === InputTypeEnum.PASSWORD ? (
            <InputAdornment position='end'>
              <IconButton onClick={onPasswordToggle} edge='end'>
                <Icon icon={passwordVisible ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
              </IconButton>
            </InputAdornment>
          ) : (
            suffix
          ),
      }}
      error={errors[name] != null && errors[name] != ''}
      // readOnly={readOnly}
      helperText={errors[name] != null && errors[name] != '' ? errors[name] + '' : undefined}
      {...other}
    />
  );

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
