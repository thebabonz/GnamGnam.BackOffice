import type { ChatConversationCmpType } from 'src/types/chat';

import { useCallback, startTransition } from 'react';

import { useRouter } from 'src/routes/hooks';

import { useTranslate } from 'src/locales';
import { useAuthStore } from 'src/store/authStore';
import { fToNow } from 'src/utilities/datetimeUtils';
import { Box, useTheme, Typography, ListItemText, useMediaQuery, ListItemButton } from 'src/design';

import { getNavItem } from './utils/get-nav-item';

// ----------------------------------------------------------------------

type Props = {
  selected: boolean;
  collapse: boolean;
  onCloseMobile: () => void;
  conversation: ChatConversationCmpType;

  onConversationClick: (conversationId: string) => Promise<void>;
  getConversationIdUrl: (convertsationId: string) => string;
};

export function ChatNavItem({ selected, collapse, conversation, onCloseMobile, onConversationClick, getConversationIdUrl }: Props) {
  const theme = useTheme();
  const { format } = useTranslate();
  const { user } = useAuthStore();

  const router = useRouter();

  const mdUp = useMediaQuery((t) => t.breakpoints.up('md'));

  const { group, displayName, displayText, participants, lastActivity, hasOnlineInGroup } = getNavItem({ conversation, currentUserId: `${user?.id}` });

  const singleParticipant = participants[0];

  const handleClickConversation = useCallback(async () => {
    try {
      if (!mdUp) {
        onCloseMobile();
      }

      await onConversationClick(conversation.id);

      const redirectPath = getConversationIdUrl(conversation.id);

      startTransition(() => {
        router.push(redirectPath);
      });
    } catch (error) {
      console.error(error);
    }
  }, [conversation.id, mdUp, onCloseMobile, router]);

  /* const renderGroup = () => (
    <Badge variant={hasOnlineInGroup ? 'online' : 'invisible'} badgeContent=" ">
      <AvatarGroup variant="compact" sx={{ width: 48, height: 48 }}>
        {participants.slice(0, 2).map((participant) => (
          <Avatar key={participant.id} alt={participant.name} src={participant.avatarUrl} />
        ))}
      </AvatarGroup>
    </Badge>
  ); */

  /* const renderSingle = () => (
    <Badge variant={singleParticipant?.status} badgeContent=" ">
      <Avatar alt={singleParticipant?.name} src={singleParticipant?.avatarUrl} sx={{ width: 48, height: 48 }} />
    </Badge>
  ); */

  return (
    <Box component="li" sx={{ display: 'flex' }}>
      <ListItemButton
        onClick={handleClickConversation}
        sx={{
          py: 1.5,
          px: 2.5,
          gap: 2,
          ...(selected && { bgcolor: 'action.selected' }),
        }}
      >
        {/* <Badge color="error" overlap="circular" badgeContent={collapse ? conversation.unreadCount : 0}>
          {group ? renderGroup() : renderSingle()}
        </Badge> */}

        {!collapse ? (
          <>
            <ListItemText
              primary={displayName}
              secondary={displayText}
              slotProps={{
                primary: { noWrap: true },
                secondary: {
                  noWrap: true,
                  /* sx: {
                    ...(conversation.unreadCount && {
                      color: 'text.primary',
                      fontWeight: 'fontWeightSemiBold',
                    }),
                  }, */
                },
              }}
            />

            {lastActivity != null && (
              <Box
                sx={{
                  display: 'flex',
                  alignSelf: 'stretch',
                  alignItems: 'flex-end',
                  flexDirection: 'column',
                }}
              >
                <Typography noWrap variant="body2" component="span" sx={{ mb: 1.5, fontSize: 12, color: 'text.disabled' }}>
                  {fToNow(lastActivity)}
                </Typography>

                {/* {!!conversation.unreadCount && (
                <Box
                  component="span"
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: 'info.main',
                  }}
                />
              )} */}
              </Box>
            )}
          </>
        ) : (
          <ListItemText
            primary={displayName}
            slotProps={{
              primary: {
                variant: 'caption',
                sx: {
                  fontSize: theme.typography.caption.fontSize,
                  textAlign: 'center',
                },
              },
            }}
          />
        )}
      </ListItemButton>
    </Box>
  );
}
