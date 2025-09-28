import { Tabs, Tab, alpha, Stack, TextField, InputAdornment, debounce } from '@mui/material';
import Label from '../../Label';
import { LabelColor } from 'style/label';
import { BaseFilterValueType, TabFilterElem } from '../types';
import { useEffect, useMemo, useState } from 'react';
import Icon from 'components/common/Icon';
import { LangDictionaryEnum, useTranslate } from 'locales';
import { DEBOUNCE_MS_VALUE } from 'types/common';

type PropsType<T> = {
  selectedVal: BaseFilterValueType;
  placeholder?: string;
  onChange: (val: BaseFilterValueType) => void;
};

export default function TableSearchFilter<T>({ selectedVal, placeholder, onChange }: PropsType<T>) {
  const { t } = useTranslate();

  const [iValue, setIValue] = useState(selectedVal);
  useEffect(() => {
    if (selectedVal != iValue) {
      setIValue(selectedVal);
    }
  }, [selectedVal]);

  const searchDelayed = useMemo(() => {
    const d = debounce(onChange, DEBOUNCE_MS_VALUE);
    return d;
  }, []);

  const onValueChanged = (v: string) => {
    setIValue(v);
    searchDelayed(v);
  };

  return (
    <Stack direction='row' alignItems='center' spacing={2} flexGrow={1} sx={{ width: 1 }}>
      <TextField
        fullWidth
        value={iValue}
        onChange={(e) => onValueChanged(e.target.value)}
        placeholder={placeholder ?? t(LangDictionaryEnum.TABLESEARCHABLESELECT_PLACEHOLDER)}
        InputProps={{
          startAdornment: (
            <InputAdornment position='start'>
              <Icon icon='eva:search-fill' sx={{ color: 'text.disabled' }} />
            </InputAdornment>
          ),
        }}
      />

      {/* <IconButton onClick={popover.onOpen}>
              <Icon icon='eva:more-vertical-fill' />
            </IconButton> */}
    </Stack>
  );
}
