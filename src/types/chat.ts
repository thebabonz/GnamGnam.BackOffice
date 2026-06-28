import type { BadgeProps } from 'src/design';
import type { Paginated } from './common';
import type { SxProps } from 'src/design';

export type IDateValue = string | number | null;
// ----------------------------------------------------------------------

export type ChatAttachmentTypes = {
  emoticons: boolean;
  image: boolean;
  file: boolean;
  audio: boolean;
};

export type IChatAttachment = {
  name: string;
  size: number;
  type: string;
  path: string;
  preview: string;
  createdAt: string;
  modifiedAt: IDateValue;
};

export type IChatMessage = {
  id: string;
  body: string;
  senderId: string;
  contentType: string;
  createdAt: IDateValue;
  attachments: IChatAttachment[];
};

export type IChatParticipant = {
  id: string;
  name: string;
  role: string;
  email: string;
  // address: string;
  avatarUrl?: string;
  // phoneNumber: string;
  lastActivity: IDateValue;
  status: BadgeProps['variant'];
};

export type IChatConversation = {
  id: string;
  type: string;
  unreadCount: number;
  messages: IChatMessage[];
  participants: IChatParticipant[];
};

export type IChatConversations = Paginated<ChatConversationCmpType>;
export type ChatConversationCmpType = {
  id: string;
  title: string;
  lastMessage: string;
  createdAt: IDateValue;
  lastUpdatedAt?: IDateValue;
};

export type ChatConversationActionType = {
  label: string;
  action: (conversationId: string) => Promise<void>;
  icon: React.ReactNode;
  sx?: SxProps;
};
