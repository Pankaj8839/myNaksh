import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Message } from '../../types/chat.types';
import { useAppSelector } from '@hooks/useAppSelector';
import AIFeedbackRow from './AIFeedbackRow';
import {
  COLORS,
  SPACING,
  FONT_SIZE,
  FONT_WEIGHT,
  LAYOUT,
  SHADOW,
  BUBBLE_RADIUS,
  RADIUS,
} from '@theme/theme';

interface MessageBubbleProps {
  message: Message;
  allMessages: Message[];
}

function formatTime(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function getSenderLabel(message: Message): string {
  switch (message.sender) {
    case 'ai_astrologer':
      return 'AI Astrologer';
    case 'human_astrologer':
      return 'Astrologer Vikram';
    default:
      return '';
  }
}

export default function MessageBubble({ message, allMessages }: MessageBubbleProps) {
  const isUser = message.sender === 'user';
  const isSystem = message.type === 'event';
  const isAI = message.type === 'ai';

  // Resolve the reply-to message
  const replyTarget = message.replyTo
    ? allMessages.find((m) => m.id === message.replyTo)
    : null;

  // ── System / Event message ────────────────────────────────
  if (isSystem) {
    return (
      <View style={styles.systemWrapper}>
        <Text style={styles.systemText}>{message.text}</Text>
      </View>
    );
  }

  // ── User message ──────────────────────────────────────────
  if (isUser) {
    return (
      <View style={styles.userRow}>
        <View>
          <View style={[styles.bubbleWrapper, !!message.reaction && styles.bubbleWrapperWithReaction]}>
            <View style={[styles.bubble, styles.userBubble]}>
              {replyTarget && <ReplyQuote target={replyTarget} />}
              <Text style={styles.messageText}>{message.text}</Text>
            </View>
            {message.reaction ? (
              <View style={[styles.reactionPill, styles.reactionRight]}>
                <Text style={styles.reactionEmoji}>{message.reaction}</Text>
              </View>
            ) : null}
          </View>
          <Text style={styles.timestampRight}>{formatTime(message.timestamp)}</Text>
        </View>
      </View>
    );
  }

  // ── Astrologer / AI message ───────────────────────────────
  const senderLabel = getSenderLabel(message);

  return (
    <View style={styles.astroOuter}>
      {/* Avatar */}
      <View style={styles.smallAvatar}>
        <Text style={styles.smallAvatarEmoji}>🔮</Text>
      </View>

      <View style={styles.astroContent}>
        <View style={[styles.bubbleWrapper, !!message.reaction && styles.bubbleWrapperWithReaction]}>
          <View style={[styles.bubble, styles.astroBubble]}>
            {replyTarget && <ReplyQuote target={replyTarget} />}
            <Text style={styles.messageText}>{message.text}</Text>
          </View>
          {message.reaction ? (
            <View style={[styles.reactionPill, styles.reactionLeft]}>
              <Text style={styles.reactionEmoji}>{message.reaction}</Text>
            </View>
          ) : null}
        </View>

        {/* Meta row */}
        <View style={styles.metaRow}>
          <Text style={styles.senderLabel}>{senderLabel}</Text>
          <Text style={styles.timestampLeft}>{formatTime(message.timestamp)}</Text>
        </View>

        {/* AI feedback row */}
        {isAI && (
          <AIFeedbackRow
            messageId={message.id}
            feedbackType={message.feedbackType ?? null}
          />
        )}
      </View>
    </View>
  );
}

// ── Reply quote sub-component ─────────────────────────────────
function ReplyQuote({ target }: { target: Message }) {
  const senderName =
    target.sender === 'user'
      ? 'You'
      : target.sender === 'ai_astrologer'
        ? 'AI Astrologer'
        : 'Astrologer Vikram';

  return (
    <View style={styles.replyQuote}>
      <Text style={styles.replyLabel}>↩ Replying to {senderName}</Text>
      <Text style={styles.replyPreviewText} numberOfLines={1}>
        {target.text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // ── System ──
  systemWrapper: {
    alignItems: 'center',
    marginVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
  },
  systemText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSystem,
    fontStyle: 'italic',
    textAlign: 'center',
  },

  // ── Shared bubble ──
  bubble: {
    maxWidth: LAYOUT.bubbleMaxWidth,
    paddingHorizontal: 12,
    paddingVertical: 10,
    ...SHADOW.small,
  },
  messageText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textPrimary,
    lineHeight: 22,
  },

  // ── User ──
  userRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingRight: SPACING.md,
    paddingLeft: SPACING.xl,
    marginBottom: 6,
  },
  userBubble: {
    backgroundColor: COLORS.bubbleUser,
    ...BUBBLE_RADIUS.right,
  },
  timestampRight: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textMuted,
    textAlign: 'right',
    marginTop: 3,
  },

  // ── Astrologer ──
  astroOuter: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingLeft: SPACING.md,
    paddingRight: SPACING.xl,
    marginBottom: 6,
  },
  smallAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.accentLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
    marginBottom: 4,
  },
  smallAvatarEmoji: {
    fontSize: 14,
  },
  astroContent: {
    flex: 1,
  },
  astroBubble: {
    backgroundColor: COLORS.bubbleAstrologer,
    ...BUBBLE_RADIUS.left,
    alignSelf: 'flex-start',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 3,
    paddingHorizontal: 2,
  },
  senderLabel: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textSecondary,
    fontWeight: FONT_WEIGHT.medium,
  },
  timestampLeft: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textMuted,
  },

  // ── Reply quote ──
  replyQuote: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
    backgroundColor: 'rgba(46, 125, 50, 0.08)',
    borderRadius: RADIUS.sm,
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginBottom: 6,
  },
  replyLabel: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.semiBold,
    marginBottom: 2,
  },
  replyPreviewText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textSecondary,
  },

  // ── Bubble wrapper (relative container for reaction pill) ──
  bubbleWrapper: {
    position: 'relative',
  },
  bubbleWrapperWithReaction: {
    paddingBottom: 14,
  },

  // ── Reaction pill ──
  reactionPill: {
    position: 'absolute',
    bottom: 2,
    backgroundColor: COLORS.reactionPill,
    borderRadius: RADIUS.full,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  reactionRight: {
    right: 6,
  },
  reactionLeft: {
    left: -1,
    bottom: -1,
  },
  reactionEmoji: {
    fontSize: 16,
  },
});
