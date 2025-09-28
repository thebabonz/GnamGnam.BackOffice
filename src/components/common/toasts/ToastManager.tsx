import { useRef, useEffect } from 'react';
import { closeSnackbar, SnackbarProvider as NotistackProvider } from 'notistack';

import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import { TypographyOwnProps } from '@mui/material/Typography';

import { StyledIcon, StyledNotistack } from './styles';
import { useSettingsStore } from 'store/settingsStore';
import Icon from '../Icon';
import { useResponsive } from 'hooks/use-responsive';
import { useToastStore } from 'store/toastStore';
import { useSnackbar, SnackbarOrigin } from 'notistack';
import { useTranslate } from 'locales';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};
function ToastInternalManager({ children }: Props) {
  const { enqueueSnackbar } = useSnackbar();
  const { messages, removeToast } = useToastStore();
  const { t } = useTranslate();

  useEffect(() => {
    if (messages.length > 0) {
      const ids: string[] = [];
      for (const mIdx in messages) {
        const m = messages[mIdx];
        let c = m.content;
        if (m.options?.translate === true) {
          c = t(c);
        }
        let anchorOrigin: SnackbarOrigin | undefined = undefined;
        if (m.options?.position != null) {
          switch (m.options?.position) {
            case 'top-left': {
              anchorOrigin = { vertical: 'top', horizontal: 'left' };
              break;
            }
            case 'top-center': {
              anchorOrigin = { vertical: 'top', horizontal: 'center' };
              break;
            }
            case 'top-right': {
              anchorOrigin = { vertical: 'top', horizontal: 'right' };
              break;
            }
            case 'bottom-left': {
              anchorOrigin = { vertical: 'bottom', horizontal: 'left' };
              break;
            }
            case 'bottom-center': {
              anchorOrigin = { vertical: 'bottom', horizontal: 'center' };
              break;
            }
            case 'bottom-right': {
              anchorOrigin = { vertical: 'bottom', horizontal: 'right' };
              break;
            }
          }
        }
        enqueueSnackbar({
          message: <div dangerouslySetInnerHTML={{ __html: c }} />,
          variant: m.variant,
          anchorOrigin: anchorOrigin,
        });
        if (m.id != null) {
          ids.push(m.id);
        }
      }
      removeToast(ids);
    }
  }, [messages]);

  return <>{children}</>;
}

type ToastIconProps = {
  icon: string;
  color: TypographyOwnProps['color'];
};
function ToastIcon({ icon, color }: ToastIconProps) {
  /*
  <StyledIcon color='warning'>
    <Icon icon='eva:alert-triangle-fill' width={24} />
  </StyledIcon>
  */

  return (
    <Icon
      icon={icon}
      width={24}
      color={color}
      sx={{
        marginLeft: (theme) => theme.spacing(0.5),
        marginRight: (theme) => theme.spacing(1.5),
      }}
    />
  );
}

export default function ToastManager({ children }: Props) {
  const lgUp = useResponsive('up', 'lg');

  const settings = useSettingsStore();

  const isRTL = settings.themeDirection === 'rtl';

  const notistackRef = useRef<any>(null);

  /*
  <StyledIcon color='warning'>
    <Icon icon='eva:alert-triangle-fill' width={24} />
  </StyledIcon>
  */
  return (
    <NotistackProvider
      ref={notistackRef}
      maxSnack={5}
      preventDuplicate
      autoHideDuration={3000}
      TransitionComponent={isRTL ? Collapse : undefined}
      variant='success' // Set default variant
      anchorOrigin={
        lgUp ? { vertical: 'top', horizontal: 'right' } : { vertical: 'top', horizontal: 'center' }
      }
      iconVariant={{
        info: <Icon icon='eva:info-fill' width={24} color={(theme) => theme.palette.info.main} />,
        success: (
          <ToastIcon
            icon='eva:checkmark-circle-2-fill'
            color={(theme) => theme.palette.success.main}
          />
        ),
        warning: (
          <ToastIcon icon='eva:alert-triangle-fill' color={(theme) => theme.palette.warning.main} />
        ),
        error: <ToastIcon icon='solar:danger-bold' color={(theme) => theme.palette.error.main} />,
      }}
      Components={{
        default: StyledNotistack,
        info: StyledNotistack,
        success: StyledNotistack,
        warning: StyledNotistack,
        error: StyledNotistack,
      }}
      // with close as default
      action={(snackbarId) => (
        <IconButton size='small' onClick={() => closeSnackbar(snackbarId)} sx={{ p: 0.5 }}>
          <Icon width={16} icon='mingcute:close-line' />
        </IconButton>
      )}>
      <ToastInternalManager>{children}</ToastInternalManager>
    </NotistackProvider>
  );
}
