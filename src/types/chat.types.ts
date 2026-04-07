export type SenderType = 'user' | 'ai_astrologer' | 'human_astrologer' | 'system';
export type MessageType = 'text' | 'ai' | 'human' | 'event';
export type FeedbackChip = 'Inaccurate' | 'Too Vague' | 'Too Long';
export type FeedbackType = 'liked' | 'disliked' | null;

export interface Message {
  id: string;
  sender: SenderType;
  text: string;
  timestamp: number;
  type: MessageType;
  hasFeedback?: boolean;
  feedbackType?: FeedbackType;
  selectedFeedbackChip?: FeedbackChip | null;
  reaction?: string | null;
  replyTo?: string | null;
}

export interface ChatState {
  messages: Message[];
  replyingTo: Message | null;
  isSessionEnded: boolean;
  sessionRating: number | null;
}
