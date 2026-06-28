import type { StackProps } from 'src/design';
import type { RowActionType } from './types';

import { useMemo } from 'react';
import { usePopover } from 'minimal-shared/hooks';

import { Stack } from 'src/design';
import { Checkbox } from 'src/design';
import { Button, MenuItem } from 'src/design';
import { Typography } from 'src/design';

import { CustomPopover } from 'src/design';
import { useTranslate, LangDictionaryEnum } from 'src/locales';

import GenericIcon from '../../../design/components/GenericIcon';

// ----------------------------------------------------------------------

interface Props<T> extends StackProps {
  dense?: boolean;
  actions?: RowActionType<T[]>[] | ((selected: any[]) => RowActionType<T[]>[]);
  rowCount: number;
  numSelected: number;
  selected?: any[];
  hideLabel?: boolean;
  onSelectAllRows: (checked: boolean) => void;
}

export default function TableSelectedAction<T>({ dense, actions, rowCount, numSelected, selected = [], hideLabel, onSelectAllRows, sx, ...other }: Props<T>) {
  const { t } = useTranslate();
  const innerActions: RowActionType<T[]>[] = useMemo(() => {
    if (typeof actions === 'function') {
      return actions(selected);
    } else {
      return actions ?? [];
    }
  }, [actions, selected]);

  const { open, anchorEl, onClose, onOpen } = usePopover();

  if (!numSelected) {
    return null;
  }

  return (
    <Stack
      direction="row"
      alignItems="center"
      sx={{
        pl: 1,
        pr: 2,
        top: 0,
        left: 0,
        width: 1,
        zIndex: 9,
        height: 58,
        position: 'absolute',
        bgcolor: 'primary.lighter',
        ...(dense && {
          height: 38,
        }),
        ...sx,
      }}
      {...other}
    >
      <Checkbox
        indeterminate={!!numSelected && numSelected < rowCount}
        checked={!!rowCount && numSelected === rowCount}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => onSelectAllRows(event.target.checked)}
      />

      {!hideLabel && (
        <Typography
          variant="subtitle2"
          sx={{
            ml: 2,
            flexGrow: 1,
            color: 'primary.main',
            ...(dense && {
              ml: 3,
            }),
          }}
        >
          {numSelected} {t(LangDictionaryEnum.TABLE_MULTISELECT_SELECTED_LABEL)}
        </Typography>
      )}

      {innerActions.length > 0 &&
        (innerActions.length == 1 ? (
          <Button
            variant="contained"
            onClick={() => {
              // setShowConfirmDialog(true);
              innerActions[0].onClick?.(selected);
            }}
            color="primary"
            size="small"
            sx={innerActions[0].sx}
          >
            {innerActions[0].icon && <GenericIcon icon={innerActions[0].icon} />}
            {innerActions[0].label}
          </Button>
        ) : (
          <>
            <Button variant="contained" onClick={onOpen}>
              {t(LangDictionaryEnum.TABLE_MULTISELECT_BUTTON_LABEL)}
              <GenericIcon icon="eva:chevron-down-fill" />
            </Button>
            <CustomPopover open={open} anchorEl={anchorEl} onClose={onClose}>
              {innerActions.map((a) => (
                <MenuItem
                  key={`action-${a.label}`}
                  onClick={() => {
                    // setShowConfirmDialog(true);
                    a.onClick?.(selected);
                  }}
                  sx={a.sx}
                >
                  {a.icon && <GenericIcon icon={a.icon} />}
                  {a.label}
                </MenuItem>
              ))}
            </CustomPopover>
          </>
        ))}
    </Stack>
  );
}
