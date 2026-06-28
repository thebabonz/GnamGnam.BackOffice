import type { UseNavCollapseReturn } from './hooks/use-collapse-nav';
import type { IChatParticipant, IChatConversations } from 'src/types/chat';

import { useMemo, useState, useEffect, useCallback } from 'react';

import { useRouter } from 'src/routes/hooks';

import { useAuthStore } from 'src/store/authStore';
import { today } from 'src/utilities/datetimeUtils';
import { Box, Fab, Stack, Drawer, Button, Tooltip, Scrollbar, TextField, useMediaQuery, InputAdornment, ClickAwayListener } from 'src/design';

import { ToggleButton } from './styles';
import { ChatNavItem } from './chat-nav-item';
import { ChatNavItemSkeleton } from './chat-skeleton';
import { ChatNavToggleButton } from './chat-nav-toggle-button';
import GenericIcon from '../../../design/components/GenericIcon';
import { ChatNavSearchResults } from './chat-nav-search-results';
import { LangDictionaryEnum, useTranslate } from 'src/locales';

// ----------------------------------------------------------------------

const NAV_WIDTH = 320;
const NAV_COLLAPSE_WIDTH = 96;

type Props = {
  loading: boolean;
  selectedConversationId: string;
  contacts: IChatParticipant[];
  collapseNav: UseNavCollapseReturn;
  conversations: IChatConversations;

  urls: {
    dashboard: () => string;
    conversationDetails: (conversationId: string) => string;
  };
};

export function ChatNav({ loading, contacts, collapseNav, conversations, selectedConversationId, urls }: Props) {
  const { t } = useTranslate();

  const router = useRouter();

  const { user } = useAuthStore();

  const mdUp = useMediaQuery((theme) => theme.breakpoints.up('md'));

  const { openMobile, onOpenMobile, onCloseMobile, onCloseDesktop, collapseDesktop, onCollapseDesktop } = collapseNav;

  const [searchContacts, setSearchContacts] = useState<{
    query: string;
    results: IChatParticipant[];
  }>({ query: '', results: [] });

  const myContact: IChatParticipant = useMemo(
    () => ({
      id: `${user?.id}`,
      role: `${user?.role}`,
      email: `${user?.email}`,
      // address: `${user?.address}`,
      name: `${user?.fullName}`,
      lastActivity: today(),
      // avatarUrl: `${user?.photoURL}`,
      // phoneNumber: `${user?.phoneNumber}`,
      status: 'online',
    }),
    [user]
  );

  useEffect(() => {
    if (!mdUp) {
      onCloseDesktop();
    }
  }, [onCloseDesktop, mdUp]);

  const handleToggleNav = useCallback(() => {
    if (mdUp) {
      onCollapseDesktop();
    } else {
      onCloseMobile();
    }
  }, [mdUp, onCloseMobile, onCollapseDesktop]);

  const handleClickCompose = useCallback(() => {
    if (!mdUp) {
      onCloseMobile();
    }
    router.push(urls.dashboard());
  }, [mdUp, onCloseMobile, router]);

  const handleSearchContacts = useCallback(
    (inputValue: string) => {
      setSearchContacts((prevState) => ({ ...prevState, query: inputValue }));

      if (inputValue) {
        const results = contacts.filter((contact) => contact.name.toLowerCase().includes(inputValue.toLowerCase()));

        setSearchContacts((prevState) => ({ ...prevState, results }));
      }
    },
    [contacts]
  );

  const handleClickAwaySearch = useCallback(() => {
    setSearchContacts({ query: '', results: [] });
  }, []);

  const handleClickResult = useCallback(
    async (result: IChatParticipant) => {
      handleClickAwaySearch();

      const linkTo = (id: string) => router.push(urls.conversationDetails(id));

      try {
        // Check if the conversation already exists
        // if (conversations.allIds.includes(result.id)) {
        //   linkTo(result.id);
        //   return;
        // }

        // Find the recipient in contacts
        const recipient = contacts.find((contact) => contact.id === result.id);
        if (!recipient) {
          console.error('Recipient not found');
          return;
        }

        // Prepare conversation data
        // const { conversationData } = initialConversation({
        //   recipients: [recipient],
        //   me: myContact,
        // });

        // Create a new conversation
        // const res = await createConversation(conversationData);
        //
        // if (!res || !res.conversation) {
        //   console.error('Failed to create conversation');
        // }

        // Navigate to the new conversation
        // linkTo(res.conversation.id);
      } catch (error) {
        console.error('Error handling click result:', error);
      }
    },
    [contacts, conversations, handleClickAwaySearch, myContact, router]
  );

  const renderLoading = () => <ChatNavItemSkeleton />;

  const renderList = () => (
    <nav>
      <Box component="ul">
        {conversations.content.map((c) => (
          <ChatNavItem
            key={c.id}
            collapse={collapseDesktop}
            conversation={c}
            selected={c.id === selectedConversationId}
            onCloseMobile={onCloseMobile}
            onConversationClick={async (cId) => router.push(urls.conversationDetails(cId))}
            getConversationIdUrl={urls.conversationDetails}
          />
        ))}
      </Box>
    </nav>
  );

  const renderListResults = () => <ChatNavSearchResults query={searchContacts.query} results={searchContacts.results} onClickResult={handleClickResult} />;

  const renderSearchInput = () => (
    <ClickAwayListener onClickAway={handleClickAwaySearch}>
      <TextField
        fullWidth
        value={searchContacts.query}
        onChange={(event) => handleSearchContacts(event.target.value)}
        placeholder={t(LangDictionaryEnum.CHAT_SEARCH_PLACEHOLDER)}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <GenericIcon icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
              </InputAdornment>
            ),
          },
        }}
        sx={{ mt: 2.5 }}
      />
    </ClickAwayListener>
  );

  const renderContent = () => (
    <>
      {/* 
      <Box
        sx={{
          pt: 2.5,
          px: 2.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {!collapseDesktop && (
          <>
            <ChatNavAccount />
            <Box sx={{ flexGrow: 1 }} />
          </>
        )}

        <IconButton onClick={handleToggleNav}>
          <GenericIcon icon={collapseDesktop ? 'eva:arrow-ios-forward-fill' : 'eva:arrow-ios-back-fill'} />
        </IconButton>

        {!collapseDesktop && (
          <IconButton onClick={handleClickCompose}>
            <GenericIcon width={24} icon="solar:user-plus-bold" />
          </IconButton>
        )} 
      </Box>*/}

      {/* <Box
        sx={{
          pt: 2.5,
          px: 2.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'absolute',

          top: 0,
          right: 0,
        }}
      >
        {mdUp && (
          <Stack>
            <IconButton onClick={handleToggleNav}>
              <GenericIcon icon={collapseDesktop ? 'eva:arrow-ios-forward-fill' : 'eva:arrow-ios-back-fill'} />
            </IconButton>
          </Stack>
        )}
      </Box> */}

      <Box sx={{ p: 2.5, pb: 0, textAlign: 'center' }}>
        {collapseDesktop ? (
          <Tooltip title={t(LangDictionaryEnum.CHAT_NEW_CHAT_LABEL)}>
            <Fab color="primary" variant="soft" onClick={handleClickCompose}>
              <GenericIcon width={24} icon="solar:pen-new-round-bold" />
            </Fab>
          </Tooltip>
        ) : (
          <Button
            fullWidth
            onClick={handleClickCompose}
            variant="soft"
            color="primary" /* sx={[(theme) => ({ mb: 1, mx: theme.spacing(2) })]} */
            sx={[(theme) => ({ height: theme.spacing(7), mr: collapseDesktop ? theme.spacing(7) : 0 })]}
          >
            <GenericIcon width={16} icon="solar:pen-new-round-bold" />
            {!collapseDesktop && <Box sx={{ ml: 1 }}>{t(LangDictionaryEnum.CHAT_NEW_CHAT_LABEL)}</Box>}
          </Button>
        )}
      </Box>

      <Box sx={{ p: 2.5, py: 0 }}>
        <Stack sx={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', mb: 2 }}>{!collapseDesktop && renderSearchInput()}</Stack>
      </Box>

      <Stack
        sx={{
          overflow: 'hidden',
        }}
      >
        {loading ? (
          renderLoading()
        ) : (
          <Scrollbar sx={{ pb: 1 }}>{searchContacts.query && !!conversations.content.length ? renderListResults() : renderList()}</Scrollbar>
        )}
      </Stack>
    </>
  );

  return (
    <>
      <ToggleButton onClick={onOpenMobile} sx={{ display: { md: 'none' } }}>
        <GenericIcon width={16} icon="solar:users-group-rounded-bold" />
      </ToggleButton>

      <Box
        sx={[
          (theme) => ({
            minHeight: 0,
            flex: '1 1 auto',
            width: NAV_WIDTH,
            position: 'relative',
            display: { xs: 'none', md: 'flex' },
            borderRight: `solid 1px ${theme.vars.palette.divider}`,
            transition: theme.transitions.create(['width'], {
              duration: theme.transitions.duration.shorter,
            }),
            ...(collapseDesktop && { width: NAV_COLLAPSE_WIDTH }),

            flexDirection: 'column',
          }),
        ]}
      >
        {mdUp && (
          <Stack
            sx={[
              (theme) => ({
                position: 'relative',
                // top: 16,
                // right: -18,

                // left: 18,
                // border: `solid 1px ${theme.vars.palette.divider}`,
                backgroundColor: theme.palette.background.default,
                // borderRadius: 9999,
              }),
            ]}
          >
            <Stack
              sx={[
                (theme) => ({
                  position: 'absolute',
                  top: 46,
                  right: -26,
                }),
              ]}
            >
              <ChatNavToggleButton
                isNavMini={collapseDesktop}
                onClick={handleToggleNav}
                sx={{
                  right: 0,
                }}
              />
              {/* <IconButton onClick={handleToggleNav}>
              <GenericIcon icon={collapseDesktop ? 'eva:arrow-ios-forward-fill' : 'eva:arrow-ios-back-fill'} />
            </IconButton> */}
            </Stack>
          </Stack>
        )}

        <Stack
          sx={{
            flexGrow: 1,
            minHeight: 0,
            // maxHeight: '100%',
            overflow: 'hidden',
          }}
        >
          {renderContent()}
        </Stack>
      </Box>

      <Drawer
        open={openMobile}
        onClose={onCloseMobile}
        slotProps={{
          backdrop: { invisible: true },
          paper: { sx: { width: NAV_WIDTH } },
        }}
      >
        {renderContent()}
      </Drawer>
    </>
  );
}
