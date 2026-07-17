type ChatMessageProps = {
  content: string;
  senderName?: string;
  createdAt?: string;
  isOwn?: boolean;
};

export default function ChatMessage({
  content,
  senderName,
  createdAt,
  isOwn = false,
}: ChatMessageProps) {
  return (
    <article
      data-own={isOwn ? "true" : "false"}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: isOwn ? "flex-end" : "flex-start",
        gap: "0.25rem",
      }}
    >
      {(senderName || createdAt) && (
        <header style={{ fontSize: "0.75rem", opacity: 0.7 }}>
          {senderName}
          {senderName && createdAt ? " · " : null}
          {createdAt}
        </header>
      )}
      <p
        style={{
          margin: 0,
          padding: "0.5rem 0.75rem",
          borderRadius: "0.75rem",
          maxWidth: "min(28rem, 100%)",
          background: isOwn ? "#2563eb" : "#e5e7eb",
          color: isOwn ? "#fff" : "#111827",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}
      >
        {content}
      </p>
    </article>
  );
}
