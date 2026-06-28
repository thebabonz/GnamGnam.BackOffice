import type { IChatMessage, IChatParticipant, IChatConversation, IChatConversations, ChatAttachmentTypes, ChatConversationActionType } from 'src/types/chat';

import { useState, useEffect, useCallback, startTransition } from 'react';

import { useRouter, useSearchParams } from 'src/routes/hooks';

import settings from 'src/settings';
import { useAuthStore } from 'src/store/authStore';

import { ChatNav } from './chat-nav';
import { ChatLayout } from './layout';
import EmptyContent from '../EmptyContent';
import { ChatMessageList } from './chat-message-list';
import { ChatMessageInput } from './chat-message-input';
import { useCollapseNav } from './hooks/use-collapse-nav';
import { LangDictionaryEnum, useTranslate } from 'src/locales';

type Props = {
  contacts?: IChatParticipant[];

  getConversations: () => Promise<IChatConversations>;
  getConversationDetails: (conversationId: string) => Promise<IChatConversation>;
  sendMessage: (msg: IChatMessage, conversationId?: string) => Promise<void>;
  urls: {
    dashboard: () => string;
    conversationDetails: (conversationId: string) => string;
  };
  attachments?: ChatAttachmentTypes;
  emptyChatContent?: React.ReactNode;
  conversationActions?: ChatConversationActionType[];
};

export default function ChatCmp({
  contacts = [],
  getConversations,
  getConversationDetails,
  sendMessage,
  emptyChatContent,
  urls,
  attachments,
  conversationActions,
}: Props) {
  const { t } = useTranslate();
  const router = useRouter();

  const { user } = useAuthStore();

  // const { contacts } = useGetContacts();

  const searchParams = useSearchParams();
  const selectedConversationId = searchParams.get('id') || '';

  const [conversationsLoading, setConversationsLoading] = useState<boolean>(true);
  const [conversations, setConversations] = useState<IChatConversations>({
    content: [],
    page: 1,
    pageSize: 10,
    totalCount: 0,
    totalPages: 0,
  });
  const [conversationLoading, setConversationLoading] = useState<boolean>(true);
  const [conversation, setConversation] = useState<IChatConversation>({
    id: '',
    type: '',
    unreadCount: 0,
    messages: [],
    participants: [],
  });

  useEffect(() => {
    setConversationsLoading(true);
    getConversations()
      .then((res) => setConversations(res))
      .finally(() => setConversationsLoading(false));
  }, []);
  useEffect(() => {
    setConversationLoading(true);
    getConversationDetails(selectedConversationId)
      .then((res) => setConversation(res))
      .finally(() => setConversationLoading(false));
  }, [selectedConversationId]);

  const roomNav = useCollapseNav();
  const conversationsNav = useCollapseNav();

  const [recipients, setRecipients] = useState<IChatParticipant[]>([]);

  useEffect(() => {
    if (!selectedConversationId) {
      startTransition(() => {
        router.push(urls.dashboard());
      });
    }
  }, [router, selectedConversationId]);

  const handleAddRecipients = useCallback((selected: IChatParticipant[]) => {
    setRecipients(selected);
  }, []);

  const filteredParticipants: IChatParticipant[] = conversation
    ? conversation.participants.filter((participant: IChatParticipant) => participant.id !== `${user?.id}`)
    : [];

  return (
    <ChatLayout
      sx={{
        overflow: 'hidden',
      }}
      slots={{
        header: /* selectedConversationId ? (
          <ChatHeaderDetails
            collapseNav={roomNav}
            participants={filteredParticipants}
            loading={conversationLoading}
            selectedConversationId={selectedConversationId}
            conversationActions={conversationActions}
          />
        ) :  */ undefined,
        nav: (
          <ChatNav
            contacts={contacts}
            conversations={conversations!}
            selectedConversationId={selectedConversationId}
            collapseNav={conversationsNav}
            loading={conversationsLoading}
            urls={urls}
          />
        ),
        main: (
          <>
            {selectedConversationId ? (
              false /* conversationError */ ? (
                <EmptyContent title={/* conversationError.message */ ''} imgUrl={`${settings.appBaseUrl}/assets/icons/empty/ic-chat-empty.svg`} />
              ) : (
                <ChatMessageList messages={conversation?.messages ?? []} participants={filteredParticipants} loading={conversationLoading} />
              )
            ) : (
              (emptyChatContent ?? (
                <EmptyContent
                  title={t(LangDictionaryEnum.CHAT_EMPTY_CHAT_TITLE)}
                  description={t(LangDictionaryEnum.CHAT_EMPTY_CHAT_SUBTITLE)}
                  imgUrl={`${settings.appBaseUrl}/assets/icons/empty/ic-chat-active.svg`}
                />
              ))
            )}

            <ChatMessageInput
              recipients={recipients}
              onAddRecipients={handleAddRecipients}
              selectedConversationId={selectedConversationId}
              disabled={false}
              // disabled={!recipients.length && !selectedConversationId}
              sendMessage={sendMessage}
              getConversationIdUrl={(cId: string) => urls.conversationDetails(cId)}
              attachments={attachments}
            />
          </>
        ),
        details: undefined,
        /*  details: conversation && selectedConversationId && (
          <ChatRoom collapseNav={roomNav} participants={filteredParticipants} loading={conversationLoading} messages={conversation?.messages ?? []} />
        ), */
      }}
    />
  );
}
