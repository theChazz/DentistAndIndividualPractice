// Typed helpers for the WhatsApp inbox (Messages screen).
// Maps 1:1 to the real backend routes verified against :5000.

import { api } from './client';

/** Delivery state of a single practice-sent message. */
export type MessageStatus = 'Sent' | 'Delivered' | 'Read';

/** Who sent a given message in a thread. */
export type MessageSender = 'Patient' | 'Practice';

/** Channel a thread runs over (currently WhatsApp only). */
export type MessageChannel = 'WhatsApp' | 'SMS';

/** A single message bubble inside a conversation. */
export interface ChatMessage {
  from: MessageSender;
  body: string;
  atUtc: string;
  status: MessageStatus;
}

/** Summary row shown in the left-hand inbox list. */
export interface MessageThreadSummary {
  id: string;
  patientName: string;
  initials: string;
  phone: string;
  lastMessage: string;
  lastAtUtc: string;
  unread: boolean;
  channel: MessageChannel;
}

/** Full conversation returned when a thread is opened. */
export interface MessageThread extends MessageThreadSummary {
  messages: ChatMessage[];
}

/** A reusable quick-reply template. */
export interface MessageTemplate {
  key: string;
  title: string;
  body: string;
}

/** GET /messages — list of inbox threads (newest first). */
export const getThreads = (signal?: AbortSignal) =>
  api.get<MessageThreadSummary[]>('/messages', signal);

/** GET /messages/{id} — open a single conversation. */
export const getThread = (id: string, signal?: AbortSignal) =>
  api.get<MessageThread>(`/messages/${id}`, signal);

/** POST /messages/{id}/reply — append a practice reply; returns updated thread. */
export const sendReply = (id: string, body: string) =>
  api.post<MessageThread>(`/messages/${id}/reply`, { body });

/** GET /messages/templates — quick-reply templates. */
export const getTemplates = (signal?: AbortSignal) =>
  api.get<MessageTemplate[]>('/messages/templates', signal);

/**
 * Fill a template body's {tokens} with known patient fields, leaving any
 * unknown tokens in place for the user to complete before sending.
 */
export function fillTemplate(
  body: string,
  vars: { name?: string; date?: string; time?: string; provider?: string; amount?: string },
): string {
  return body.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = (vars as Record<string, string | undefined>)[key];
    return value ?? match;
  });
}
