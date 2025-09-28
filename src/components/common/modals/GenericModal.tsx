import { ReactNode, forwardRef } from 'react';
import { GenericModalPropsType, MessageBoxButtonType, ModalType } from './types';
import { TransitionProps } from '@mui/material/transitions';
import {
  AppBar,
  Box,
  Button,
  Container,
  Dialog,
  DialogTitle,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Slide,
  Toolbar,
  Typography,
} from '@mui/material';
import Icon from '../Icon';
import { useResponsive } from 'hooks/use-responsive';

type PropsType = GenericModalPropsType & {
  title: string;
  message?: string;
  type?: ModalType;
  children?: ReactNode;
  large?: boolean;
  buttons?: MessageBoxButtonType[];
  backBtn?: boolean;
  onBack?: () => void;
  backdropClassName?: string;
};

const Transition = forwardRef(
  (
    props: TransitionProps & {
      children: React.ReactElement;
    },
    ref: React.Ref<unknown>,
  ) => <Slide direction='up' ref={ref} {...props} />,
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
  backdropClassName,
}: PropsType) => {
  const lgUp = useResponsive('up', 'lg');

  return (
    <Dialog
      fullScreen={!lgUp}
      className={className}
      open={show}
      onClose={onClose}
      TransitionComponent={Transition}>
      {!lgUp ? (
        <>
          <AppBar position='relative' color='default'>
            <Toolbar>
              <IconButton color='inherit' edge='start' onClick={onClose}>
                <Icon icon='mingcute:close-line' />
              </IconButton>

              <Typography variant='h6' sx={{ flex: 1, ml: 2 }}>
                {/* Sound */}
              </Typography>

              {/* <Button autoFocus color='inherit' variant='contained' onClick={onClose}>
                Save
              </Button> */}
            </Toolbar>
          </AppBar>
        </>
      ) : undefined}
      <Container
        sx={{
          height: '100%',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          minWidth: (theme) => (lgUp ? 600 : undefined),
          paddingBottom: (theme) => theme.spacing(2),
        }}>
        {!lgUp ? (
          <Typography variant='h4' sx={{ position: 'relative' }}>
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
          <DialogTitle sx={{ position: 'relative' }}>{title}</DialogTitle>
        )}
        {children}
      </Container>
    </Dialog>
  );
};
