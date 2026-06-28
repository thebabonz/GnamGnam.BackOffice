import type { ConfirmDialogProps } from './types';

import { Stack, Button, Dialog, DialogTitle, DialogActions, DialogContent } from 'src/design';

// ----------------------------------------------------------------------

export default function ConfirmDialog({ title, titleIcon, content, action, open, onClose, ...other }: ConfirmDialogProps) {
  return (
    <Dialog fullWidth maxWidth="xs" open={open} onClose={onClose} {...other}>
      <DialogTitle sx={{ pb: 2 }}>
        <Stack flexDirection="row" sx={{ gap: 2 }}>
          {titleIcon}
          {title}
        </Stack>
      </DialogTitle>

      {content && <DialogContent sx={{ typography: 'body2' }}> {content} </DialogContent>}

      <DialogActions>
        {action}

        <Button variant="outlined" color="inherit" onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
}
