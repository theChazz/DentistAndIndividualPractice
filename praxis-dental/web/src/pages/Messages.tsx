import { useEffect, useMemo, useRef, useState } from 'react';
import { ApiError } from '../api/client';
import {
  getThreads,
  getThread,
  getTemplates,
  sendReply,
  fillTemplate,
  type ChatMessage,
  type MessageThread,
  type MessageThreadSummary,
  type MessageTemplate,
} from '../api/messages';
import { Avatar, Badge, Button, EmptyState, Alert, Icon } from '../ds';
import { formatTime24 } from '../lib/format';

/* WhatsApp inbox — two-pane: thread list (left) + open conversation (right). */
export function Messages() {
  const [threads, setThreads] = useState<MessageThreadSummary[]>([]);
  const [templates, setTemplates] = useState<MessageTemplate[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [thread, setThread] = useState<MessageThread | null>(null);
  const [loading, setLoading] = useState(true);
  const [threadLoading, setThreadLoading] = useState(false);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [offline, setOffline] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load inbox + templates once.
  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        const [list, tmpl] = await Promise.all([
          getThreads(ctrl.signal),
          getTemplates(ctrl.signal),
        ]);
        setThreads(list);
        setTemplates(tmpl);
        setOffline(false);
        if (list.length) setActiveId((cur) => cur ?? list[0].id);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (err instanceof ApiError) setOffline(true);
      } finally {
        setLoading(false);
      }
    })();
    return () => ctrl.abort();
  }, []);

  // Open a thread when the selection changes.
  useEffect(() => {
    if (!activeId) return;
    const ctrl = new AbortController();
    setThreadLoading(true);
    (async () => {
      try {
        const t = await getThread(activeId, ctrl.signal);
        setThread(t);
        setOffline(false);
        // Opening a thread clears its unread dot.
        setThreads((prev) =>
          prev.map((p) => (p.id === activeId ? { ...p, unread: false } : p)),
        );
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (err instanceof ApiError) setOffline(true);
      } finally {
        setThreadLoading(false);
      }
    })();
    return () => ctrl.abort();
  }, [activeId]);

  // Keep the conversation pinned to the newest message.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [thread?.messages.length, activeId]);

  const unreadCount = useMemo(
    () => threads.filter((t) => t.unread).length,
    [threads],
  );

  async function handleSend() {
    const body = draft.trim();
    if (!body || !activeId || sending) return;
    setSending(true);
    try {
      const updated = await sendReply(activeId, body);
      setThread(updated);
      setDraft('');
      setOffline(false);
      // Reflect the new last-message in the inbox list.
      setThreads((prev) =>
        prev.map((p) =>
          p.id === activeId
            ? { ...p, lastMessage: updated.lastMessage, lastAtUtc: updated.lastAtUtc, unread: false }
            : p,
        ),
      );
    } catch (err) {
      if (err instanceof ApiError) setOffline(true);
    } finally {
      setSending(false);
    }
  }

  function applyTemplate(t: MessageTemplate) {
    const filled = fillTemplate(t.body, {
      name: thread?.patientName?.split(' ')[0],
      provider: 'Dr Pillay',
    });
    setDraft(filled);
  }

  return (
    <div style={{ padding: 24, height: '100%', boxSizing: 'border-box' }}>
      {offline && (
        <Alert
          tone="warning"
          icon={<Icon name="zap" size={18} />}
          title="Connection to WhatsApp unavailable"
          style={{ marginBottom: 16 }}
        >
          We could not reach the messaging service. Replies are queued and will
          send once you are back online.
        </Alert>
      )}

      <div
        style={{
          height: offline ? 'calc(100% - 78px)' : '100%',
          display: 'grid',
          gridTemplateColumns: '320px 1fr',
          overflow: 'hidden',
          background: 'var(--surface-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--card-radius)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        {/* ----------------------------------------------------- Thread list */}
        <div
          style={{
            borderRight: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            minHeight: 0,
          }}
        >
          <div
            style={{
              padding: '16px 18px',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Icon name="whatsapp" size={19} color="var(--whatsapp)" />
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16 }}>
              WhatsApp
            </span>
            {unreadCount > 0 && (
              <Badge tone="whatsapp" style={{ marginLeft: 'auto' }}>
                {unreadCount} new
              </Badge>
            )}
          </div>

          <div style={{ overflowY: 'auto', flex: 1, minHeight: 0 }}>
            {loading ? (
              <ThreadSkeleton />
            ) : threads.length === 0 ? (
              <EmptyState
                icon={<Icon name="whatsapp" size={24} />}
                title="No conversations yet"
                message="Patient WhatsApp messages will land here."
              />
            ) : (
              threads.map((m) => {
                const active = m.id === activeId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveId(m.id)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      display: 'flex',
                      gap: 12,
                      alignItems: 'center',
                      padding: '13px 18px',
                      cursor: 'pointer',
                      background: active ? 'var(--surface-hover)' : 'transparent',
                      borderBottom: '1px solid var(--border-subtle)',
                      borderLeft: active
                        ? '3px solid var(--whatsapp)'
                        : '3px solid transparent',
                      borderTop: 'none',
                      borderRight: 'none',
                      font: 'inherit',
                    }}
                  >
                    <Avatar name={m.patientName} size={40} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'baseline',
                          gap: 8,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 14,
                            fontWeight: 600,
                            color: 'var(--text-strong)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {m.patientName}
                        </span>
                        <span style={{ fontSize: 11, color: 'var(--text-subtle)', flexShrink: 0 }}>
                          {formatTime24(m.lastAtUtc)}
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: 12.5,
                          color: m.unread ? 'var(--text-body)' : 'var(--text-muted)',
                          fontWeight: m.unread ? 600 : 400,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {m.lastMessage}
                      </div>
                    </div>
                    {m.unread && (
                      <span
                        aria-label="Unread"
                        style={{
                          width: 9,
                          height: 9,
                          borderRadius: '50%',
                          background: 'var(--whatsapp)',
                          flexShrink: 0,
                        }}
                      />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* --------------------------------------------------- Conversation */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            background: 'var(--sand-100)',
            minHeight: 0,
          }}
        >
          {!thread ? (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <EmptyState
                icon={<Icon name="chat" size={24} />}
                title="Select a conversation"
                message="Choose a patient on the left to read and reply."
              />
            </div>
          ) : (
            <>
              {/* Conversation header */}
              <div
                style={{
                  padding: '13px 20px',
                  borderBottom: '1px solid var(--border-subtle)',
                  background: 'var(--surface-card)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <Avatar name={thread.patientName} size={38} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)' }}>
                    {thread.patientName}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-subtle)' }}>
                    {thread.phone} · linked to patient record
                  </div>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<Icon name="calendar" size={14} />}
                >
                  Book from chat
                </Button>
              </div>

              {/* Messages */}
              <div
                ref={scrollRef}
                style={{
                  flex: 1,
                  overflowY: 'auto',
                  padding: '20px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  minHeight: 0,
                }}
              >
                {threadLoading && thread.messages.length === 0 ? (
                  <span style={{ color: 'var(--text-subtle)', fontSize: 13 }}>Loading…</span>
                ) : (
                  thread.messages.map((t, i) => <Bubble key={i} msg={t} />)
                )}
              </div>

              {/* Composer */}
              <div
                style={{
                  padding: '12px 18px',
                  background: 'var(--surface-card)',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                {templates.length > 0 && (
                  <div
                    style={{
                      display: 'flex',
                      gap: 7,
                      marginBottom: 10,
                      overflowX: 'auto',
                      paddingBottom: 2,
                    }}
                  >
                    {templates.map((t) => (
                      <button
                        key={t.key}
                        type="button"
                        title={t.body}
                        onClick={() => applyTemplate(t)}
                        style={{
                          height: 28,
                          padding: '0 11px',
                          borderRadius: 'var(--radius-pill)',
                          background: 'var(--surface-app)',
                          border: '1px solid var(--border-subtle)',
                          fontSize: 12,
                          fontWeight: 600,
                          color: 'var(--text-muted)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                          flexShrink: 0,
                        }}
                      >
                        {t.title}
                      </button>
                    ))}
                  </div>
                )}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleSend();
                  }}
                  style={{ display: 'flex', gap: 10, alignItems: 'center' }}
                >
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Type a message…"
                    aria-label="Type a message"
                    style={{
                      flex: 1,
                      height: 44,
                      padding: '0 16px',
                      background: 'var(--surface-app)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-pill)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: 13.5,
                      color: 'var(--text-strong)',
                      outline: 'none',
                      minWidth: 0,
                    }}
                  />
                  <Button
                    type="submit"
                    variant="whatsapp"
                    loading={sending}
                    disabled={!draft.trim()}
                    iconRight={!sending ? <Icon name="chevronRight" size={18} /> : null}
                  >
                    Send
                  </Button>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Bubble */

function Bubble({ msg }: { msg: ChatMessage }) {
  const mine = msg.from === 'Practice';
  return (
    <div style={{ alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '70%' }}>
      <div
        style={{
          padding: '9px 13px',
          borderRadius: mine ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
          background: mine ? 'var(--whatsapp-soft)' : 'var(--surface-card)',
          border: '1px solid var(--border-subtle)',
          fontSize: 13.5,
          color: 'var(--text-body)',
          lineHeight: 1.45,
          boxShadow: 'var(--shadow-xs)',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
        }}
      >
        {msg.body}
      </div>
      <div
        style={{
          fontSize: 10.5,
          color: 'var(--text-subtle)',
          marginTop: 3,
          display: 'flex',
          gap: 4,
          justifyContent: mine ? 'flex-end' : 'flex-start',
          alignItems: 'center',
        }}
      >
        {formatTime24(msg.atUtc)}
        {mine && <Ticks status={msg.status} />}
      </div>
    </div>
  );
}

/** WhatsApp-style delivery ticks: Sent = single grey, Delivered = double grey, Read = double green. */
function Ticks({ status }: { status: ChatMessage['status'] }) {
  if (status === 'Sent') {
    return <Icon name="check" size={13} color="var(--text-subtle)" aria-label="Sent" />;
  }
  const color = status === 'Read' ? 'var(--whatsapp)' : 'var(--text-subtle)';
  return <Icon name="checkcheck" size={13} color={color} aria-label={status} />;
}

/* ------------------------------------------------------------- Skeleton */

function ThreadSkeleton() {
  return (
    <div>
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            gap: 12,
            alignItems: 'center',
            padding: '13px 18px',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: 'var(--surface-hover)',
              flexShrink: 0,
            }}
          />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 7 }}>
            <div style={{ height: 11, width: '55%', borderRadius: 6, background: 'var(--surface-hover)' }} />
            <div style={{ height: 10, width: '80%', borderRadius: 6, background: 'var(--surface-hover)' }} />
          </div>
        </div>
      ))}
    </div>
  );
}
