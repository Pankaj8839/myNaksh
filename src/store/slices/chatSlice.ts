import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ChatState, Message, FeedbackType, FeedbackChip } from '../../types/chat.types';
import { MOCK_MESSAGES } from '../../data/mockMessages';

const initialState: ChatState = {
  messages: MOCK_MESSAGES,
  replyingTo: null,
  isSessionEnded: false,
  sessionRating: null,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    sendMessage: (state, action: PayloadAction<string>) => {
      const newMsg: Message = {
        id: Date.now().toString(),
        sender: 'user',
        text: action.payload,
        timestamp: Date.now(),
        type: 'text',
        replyTo: state.replyingTo?.id ?? null,
      };
      state.messages.push(newMsg);
      state.replyingTo = null;
    },

    setReplyingTo: (state, action: PayloadAction<Message | null>) => {
      state.replyingTo = action.payload;
    },

    setReaction: (state, action: PayloadAction<{ messageId: string; emoji: string }>) => {
      const msg = state.messages.find((m) => m.id === action.payload.messageId);
      if (msg) msg.reaction = action.payload.emoji;
    },

    setFeedback: (
      state,
      action: PayloadAction<{ messageId: string; feedbackType: FeedbackType }>
    ) => {
      const msg = state.messages.find((m) => m.id === action.payload.messageId);
      if (msg) {
        msg.feedbackType = action.payload.feedbackType;
        msg.hasFeedback = true;
        msg.selectedFeedbackChip = null;
      }
    },

    setFeedbackChip: (
      state,
      action: PayloadAction<{ messageId: string; chip: FeedbackChip }>
    ) => {
      const msg = state.messages.find((m) => m.id === action.payload.messageId);
      if (msg) msg.selectedFeedbackChip = action.payload.chip;
    },

    endSession: (state) => {
      state.isSessionEnded = true;
    },

    submitRating: (state, action: PayloadAction<number>) => {
      state.sessionRating = action.payload;
    },
  },
});

export const {
  sendMessage,
  setReplyingTo,
  setReaction,
  setFeedback,
  setFeedbackChip,
  endSession,
  submitRating,
} = chatSlice.actions;

export default chatSlice.reducer;
