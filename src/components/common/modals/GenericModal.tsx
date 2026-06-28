import type { ReactNode } from 'react';
import type { TransitionProps } from 'src/design';
import type { MessageBoxButtonType, GenericModalPropsType } from './types';

import { forwardRef } from 'react';

import { Slide, AppBar, Dialog, Toolbar, Container, IconButton, Typography, DialogTitle } from 'src/design';

import { useResponsive } from 'src/hooks/use-responsive';

import { ModalType } from './types';
import GenericIcon from '../../../design/components/GenericIcon';

type PropsType = GenericModalPropsType & {
  title: string | ReactNode;
  message?: string;
  type?: ModalType;
  children?: ReactNode;
  large?: boolean;
  buttons?: MessageBoxButtonType[];
  backBtn?: boolean;
  onBack?: () => void;
};

const Transition = forwardRef(
  (
    props: TransitionProps & {
      children: React.ReactElement;
    },
    ref: React.Ref<unknown>
  ) => <Slide direction="up" ref={ref} {...props} />
);

export default ({
  show = true,
  title,
  message,
  type = ModalType.detail,
  children,
  large = false,
  buttons = [],
  onClose,
  backBtn = false,
  onBack,
  className,
  hideBackdrop = false,
}: PropsType) => {
  const lgUp = useResponsive('up', 'lg');

  return (
    <Dialog
      fullScreen={!lgUp}
      className={className}
      open={show}
      fullWidth={large}
      sx={{
        '& .MuiDialog-container': {
          '& .MuiPaper-root': {
            minWidth: lgUp && large ? '80%' : undefined,
            minHeight: lgUp && large ? '80%' : undefined,
            '& .MuiContainer-root': {
              flexGrow: 1,
            },
          },
        },
      }}
      onClose={onClose}
      hideBackdrop={hideBackdrop}
      TransitionComponent={Transition}
    >
      {!lgUp ? (
        <AppBar position="relative" color="default">
          <Toolbar>
            <IconButton color="inherit" edge="start" onClick={onClose}>
              <GenericIcon icon="mingcute:close-line" />
            </IconButton>

            <Typography variant="h6" sx={{ flex: 1, ml: 2, alignSelf: 'stretch' }} noWrap>
              {/* Sound */}
            </Typography>

            {/* <Button autoFocus color='inherit' variant='contained' onClick={onClose}>
                Save
              </Button> */}
          </Toolbar>
        </AppBar>
      ) : undefined}
      <Container
        sx={{
          height: '100%',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          minWidth: (theme) => (lgUp ? 600 : undefined),
          paddingBottom: (theme) => theme.spacing(2),
        }}
      >
        {title != null && (
          <>
            {!lgUp ? (
              <Typography
                variant="h4"
                sx={{
                  position: 'relative',
                  marginTop: (theme) => theme.spacing(2),
                  marginBottom: (theme) => theme.spacing(2),
                  textAlign: 'center',
                }}
              >
                {title}
                {/* <Icon
              icon={'mingcute:right-fill'}
              sx={{
                width: 112,
                right: -32,
                height: 112,
                opacity: 0.15,
                position: 'absolute',
              }}
            /> */}
              </Typography>
            ) : (
              <>
                <DialogTitle sx={{ position: 'relative' }}>{title}</DialogTitle>
                <IconButton
                  aria-label="close"
                  onClick={onClose}
                  sx={(theme) => ({
                    position: 'absolute',
                    right: 8,
                    top: 8,
                    color: theme.palette.grey[500],
                  })}
                >
                  <GenericIcon icon="radix-icons:cross-2" width={lgUp ? 32 : 64} />
                </IconButton>
              </>
            )}
          </>
        )}

        {children}
      </Container>
    </Dialog>
  );
};
