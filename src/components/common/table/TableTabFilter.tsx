import { Tabs, Tab, alpha } from '@mui/material';
import Label from '../Label';
import { LabelColor } from 'style/label';
import { TabFilterElem } from './types';

type PropsType<T> = {
  tabs: TabFilterElem[];
  selectedVal: any;
  onChange: (val: any) => void;
};

export default function TableTabFilter<T>({ tabs, selectedVal, onChange }: PropsType<T>) {
  return (
    <Tabs
      value={selectedVal}
      onChange={(e, val) => onChange(val)}
      sx={{
        px: 2.5,
        boxShadow: (theme) => `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
      }}>
      {tabs.map((tab) => (
        <Tab
          key={tab.value as any}
          iconPosition={tab.count != null ? 'end' : undefined}
          value={tab.value}
          label={tab.label}
          icon={
            tab.count != null ? (
              <Label
                variant={((tab.value === 'all' || tab.value === selectedVal) && 'filled') || 'soft'}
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
