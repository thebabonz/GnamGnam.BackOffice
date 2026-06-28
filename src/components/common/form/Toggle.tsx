import type { Theme, SxProps } from 'src/design';

import { useField } from 'formik';

import { Switch, FormGroup, FormControlLabel } from 'src/design';

export interface Props {
  name: string;
  label: string;
  context?: string;
  disabled?: boolean;
  readOnly?: boolean;
  sx?: SxProps<Theme>;
  onChange?: (value: boolean) => any;
}

export default ({ name, label, context, sx, disabled = false, readOnly = false, onChange = undefined }: Props) => {
  const [field, meta, helpers] = useField(name);

  return (
    <FormGroup>
      <FormControlLabel
        control={<Switch />}
        label={label}
        sx={sx}
        checked={meta.value}
        onChange={(e) => {
          if (!readOnly) {
            helpers.setValue(!meta.value);
            onChange?.(!meta.value);
          }
        }}
        /* inline */
        disabled={disabled || readOnly}
        /* readOnly={readOnly} */

        name={name}
        /* type={'switch'} */
        id={`toggle-${name}`}
        value={meta.value}
      />
    </FormGroup>
  );
};
