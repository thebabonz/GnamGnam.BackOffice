import { Tabs, Tab, alpha } from '@mui/material';
import Label from '../../Label';
import { LabelColor } from 'style/label';
import { BaseFilterValueType, TabFilterElem } from '../types';
import { useMemo } from 'react';

type PropsType<T> = {
  tabs: TabFilterElem[];
  selectedVal: BaseFilterValueType;
  onChange: (val: BaseFilterValueType) => void;
};

const DEFAULT_VAL = 0;
export default function TableTabFilter<T>({ tabs, selectedVal, onChange }: PropsType<T>) {
  const selValSingle = useMemo(() => {
    if (selectedVal != null && Array.isArray(selectedVal) && selectedVal.length > 0) {
      return selectedVal[0];
    }
    return DEFAULT_VAL;
  }, [selectedVal]);

  return (
    <Tabs
      value={selValSingle}
      indicatorColor='primary'
      onChange={(e, val) => onChange(val != DEFAULT_VAL ? [val] : null)}
      sx={{
        px: 2.5,
        boxShadow: (theme) => `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
      }}>
      {tabs.map((tab, idx) => (
        <Tab
          key={(tab.value as any) ?? `empty-${idx}`}
          iconPosition={tab.count != null ? 'end' : undefined}
          value={tab.value}
          label={tab.label}
          icon={
            tab.count != null ? (
              <Label
                variant={((tab.value === null || tab.value === selectedVal) && 'filled') || 'soft'}
                color={tab.color}>
                {tab.count}
              </Label>
            ) : undefined
          }
        />
      ))}
    </Tabs>
  );
}
