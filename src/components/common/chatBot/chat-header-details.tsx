import type { UseNavCollapseReturn } from './hooks/use-collapse-nav';
import type { IChatParticipant, ChatConversationCmpType, ChatConversationActionType } from 'src/types/chat';

import { useCallback } from 'react';
import { usePopover } from 'minimal-shared/hooks';

import { fToNow } from 'src/utilities/datetimeUtils';
import {
  Box,
  Badge,
  Avatar,
  MenuList,
  MenuItem,
  Typography,
  IconButton,
  AvatarGroup,
  ListItemText,
  useMediaQuery,
  CustomPopover,
  avatarGroupClasses,
} from 'src/design';

import { ChatHeaderSkeleton } from './chat-skeleton';
import GenericIcon from '../../../design/components/GenericIcon';

// ----------------------------------------------------------------------

type Props = {
  loading: boolean;
  participants: IChatParticipant[];
  collapseNav: UseNavCollapseReturn;

  selectedConversation: ChatConversationCmpType;
  conversationActions?: ChatConversationActionType[];
};

export function ChatHeaderDetails({ collapseNav, participants, loading, selectedConversation, conversationActions }: Props) {
  // const { t } = useTranslate();
  const lgUp = useMediaQuery((theme) => theme.breakpoints.up('lg'));

  const menuActions = usePopover();

  const isGroup = participants.length > 1;

  const singleParticipant = participants[0];

  const { collapseDesktop, onCollapseDesktop, onOpenMobile } = collapseNav;

  const handleToggleNav = useCallback(() => {
    if (lgUp) {
      onCollapseDesktop();
    } else {
      onOpenMobile();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lgUp]);

  const renderGroup = () => (
    <AvatarGroup
      max={3}
      sx={{
        [`& .${avatarGroupClasses.avatar}`]: {
          width: 32,
          height: 32,
        },
      }}
    >
      {participants.map((participant) => (
        <Avatar key={participant.id} alt={participant.name} src={participant.avatarUrl ?? ''} />
      ))}
    </AvatarGroup>
  );

  const renderSingle = () => (
    <Box sx={{ gap: 2, display: 'flex', alignItems: 'center' }}>
      <Badge variant={singleParticipant?.status} badgeContent=" ">
        <Avatar src={singleParticipant?.avatarUrl ?? ''} alt={singleParticipant?.name} />
      </Badge>

      <ListItemText
        primary={singleParticipant?.name}
        secondary={singleParticipant?.status === 'offline' ? fToNow(singleParticipant?.lastActivity) : singleParticipant?.status}
      />
    </Box>
  );

  if (loading) {
    return <ChatHeaderSkeleton />;
  }

  const renderMenuActions = () => (
    <CustomPopover open={menuActions.open} anchorEl={menuActions.anchorEl} onClose={menuActions.onClose}>
      <MenuList>
        {conversationActions?.map((ca) => (
          <MenuItem onClick={() => ca.action(selectedConversation.id)} sx={ca.sx}>
            {ca.icon}
            {ca.label}
          </MenuItem>
        ))}
        {/* <Divider sx={{ borderStyle: 'dashed' }} /> */}
      </MenuList>
    </CustomPopover>
  );

  return (
    <>
      {/* {isGroup ? renderGroup() : renderSingle()} */}

      <Typography variant="h6">{selectedConversation.title}</Typography>

      <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'flex-end' }}>
        {/* <IconButton>
          <GenericIcon icon="solar:phone-bold" />
        </IconButton>

        <IconButton>
          <GenericIcon icon="solar:videocamera-record-bold" />
        </IconButton>
 */}
        {/* TODO: Abilitare se si vuole implementare la navbar della descrizione della chat
        <IconButton onClick={handleToggleNav}>
          <GenericIcon icon={!collapseDesktop ? 'custom:sidebar-unfold-fill' : 'custom:sidebar-fold-fill'} />
        </IconButton> */}

        {conversationActions != null && conversationActions.length > 0 && (
          <IconButton onClick={menuActions.onOpen}>
            <GenericIcon icon="eva:more-vertical-fill" />
          </IconButton>
        )}
      </Box>

      {conversationActions != null && conversationActions.length > 0 && renderMenuActions()}
    </>
  );
}
