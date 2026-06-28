import type { IChatMessage, IChatParticipant, ChatAttachmentTypes } from 'src/types/chat';

import { useRef, useMemo, useState, useCallback } from 'react';

import { useRouter } from 'src/routes/hooks';

import { LangDictionaryEnum, useTranslate } from 'src/locales';
import { useAuthStore } from 'src/store/authStore';
import { today } from 'src/utilities/datetimeUtils';
import { Box, InputBase, IconButton } from 'src/design';

import GenericIcon from '../../../design/components/GenericIcon';
import { initialConversation } from './utils/initial-conversation';

// ----------------------------------------------------------------------

type Props = {
  disabled: boolean;
  recipients: IChatParticipant[];
  onAddRecipients: (recipients: IChatParticipant[]) => void;

  selectedConversationId?: string;
  sendMessage: (msg: IChatMessage, conversationId?: string) => Promise<void>;
  getConversationIdUrl: (convertsationId: string) => string;
  attachments?: ChatAttachmentTypes;
};

export function ChatMessageInput({
  disabled,
  recipients,
  onAddRecipients,
  selectedConversationId,
  // getConversationIdUrl,
  sendMessage,
  attachments,
}: Props) {
  const { t, format } = useTranslate();
  const router = useRouter();

  const { user } = useAuthStore();

  const fileRef = useRef<HTMLInputElement>(null);

  const [message, setMessage] = useState('');

  const myContact: IChatParticipant = useMemo(
    () => ({
      id: `${user?.id}`,
      role: `${user?.role}`,
      email: `${user?.email}`,
      // address: `${user?.address}`,
      name: user?.fullName ?? '',
      lastActivity: today(),
      // avatarUrl: `${user?.photoURL}`,
      // phoneNumber: `${user?.phoneNumber}`,
      status: 'online',
    }),
    [user]
  );

  const { messageData, conversationData } = initialConversation({
    message,
    recipients,
    me: myContact,
  });

  const handleAttach = useCallback(() => {
    if (fileRef.current) {
      fileRef.current.click();
    }
  }, []);

  const handleChangeMessage = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(event.target.value);
  }, []);

  const handleSendMessage = useCallback(async () => {
    try {
      // if (selectedConversationId) {
      // If the conversation already exists
      await sendMessage(messageData, selectedConversationId);
      // } else {
      //   // If the conversation does not exist
      //   const res = await createConversation(conversationData);
      //   router.push(getConversationIdPath(res.conversation.id));
      //
      //   onAddRecipients([]);
      // }
    } catch (error) {
      console.error(error);
    } finally {
      setMessage('');
    }
  }, [conversationData, message, messageData, onAddRecipients, router, selectedConversationId]);

  const handleKeyUp = useCallback(
    async (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key !== 'Enter' || !message) return;

      await handleSendMessage();
    },
    [conversationData, message, messageData, onAddRecipients, router, selectedConversationId]
  );

  return (
    <>
      <InputBase
        name="chat-message"
        id="chat-message-input"
        value={message}
        onKeyUp={handleKeyUp}
        onChange={handleChangeMessage}
        placeholder={t(LangDictionaryEnum.CHAT_TYPE_MESSAGE_PLACEHOLDER)}
        disabled={disabled}
        startAdornment={
          attachments != null && attachments.emoticons ? (
            <IconButton>
              <GenericIcon icon="eva:smiling-face-fill" />
            </IconButton>
          ) : (
            <Box sx={{ marginLeft: 2 }} />
          )
        }
        endAdornment={
          message != null && message.length > 0 ? (
            <Box sx={{ flexShrink: 0, display: 'flex' }}>
              <IconButton onClick={handleSendMessage}>
                <GenericIcon icon="solar:plain-2-bold" />
              </IconButton>
            </Box>
          ) : (
            attachments != null &&
            (attachments?.image || attachments?.file || attachments?.audio) && (
              <Box sx={{ flexShrink: 0, display: 'flex' }}>
                {attachments?.image && (
                  <IconButton onClick={handleAttach}>
                    <GenericIcon icon="solar:gallery-add-bold" />
                  </IconButton>
                )}
                {attachments?.file && (
                  <IconButton onClick={handleAttach}>
                    <GenericIcon icon="eva:attach-2-fill" />
                  </IconButton>
                )}
                {attachments?.audio && (
                  <IconButton>
                    <GenericIcon icon="solar:microphone-bold" />
                  </IconButton>
                )}
              </Box>
            )
          )
        }
        sx={[
          (theme) => ({
            px: 1,
            height: 56,
            flexShrink: 0,
            borderTop: `solid 1px ${theme.vars.palette.divider}`,
          }),
        ]}
      />

      <input type="file" ref={fileRef} style={{ display: 'none' }} />
    </>
  );
}
