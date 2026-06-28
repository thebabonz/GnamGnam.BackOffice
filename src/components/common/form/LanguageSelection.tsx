import type { SelectProps } from '@mui/material';

import { useMemo } from 'react';
import ReactFlagsSelect from 'react-flags-select';
import { useField, useFormikContext } from 'formik';

import { getNestedProperty } from 'src/utilities/funcUtils';

import { LanguageEnum } from 'src/types/appUsers';

import FormErrorMessage from './FormErrorMessage';

type PropsType = SelectProps & {
  name: string;
  label: string;
  disabled?: boolean;
  readOnly?: boolean;
  hideErrorMsg?: boolean;
  hideTooltip?: boolean;
  onChange?: (val: any) => void;
};

export default ({ name, label, disabled, onChange = undefined }: PropsType) => {
  const [field, meta, helpers] = useField(name);
  const { errors } = useFormikContext<any>();
  const error = getNestedProperty(errors, name);

  const value = useMemo(() => {
    if (field.value === LanguageEnum.ENG) {
      return 'GB';
    }
    return field.value;
  }, [field.value]);

  // console.log(name + ' meta', meta);
  const onSelectChanged = (e: string) => {
    if (e === 'GB') {
      e = LanguageEnum.ENG;
    }
    const lang = e as LanguageEnum;

    onChange?.(lang);
    return helpers.setValue(lang);
  };

  return (
    <div>
      <ReactFlagsSelect
        placeholder={label}
        selected={value}
        onSelect={onSelectChanged}
        countries={['GB', 'IT']}
        customLabels={{ GB: 'English', IT: 'Italiano' }}
      />
      <FormErrorMessage error={errors[name]} />
    </div>
  );
};
