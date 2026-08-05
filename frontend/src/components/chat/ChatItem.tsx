import { Avatar, Box } from "@mui/material";
import { lazy, Suspense } from "react";
import { useAuth } from "../../context/useAuth";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

const LazySyntaxHighlighter = lazy(async () => {
  const [syntaxModule, styleModule] = await Promise.all([
    import("react-syntax-highlighter"),
    import("react-syntax-highlighter/dist/esm/styles/prism"),
  ]);
  return {
    default: ({ language, customStyle, children }: any) => (
      <syntaxModule.Prism
        language={language}
        style={styleModule.coldarkDark}
        customStyle={customStyle}
      >
        {children}
      </syntaxModule.Prism>
    ),
  };
});

const CodeBlock = ({
  language,
  content,
}: {
  language: string;
  content: string;
}) => (
  <Suspense
    fallback={
      <Box
        sx={{
          p: 2,
          fontFamily: "'Fira Code', 'Cascadia Code', monospace",
          whiteSpace: "pre-wrap",
          background: "rgba(255, 255, 255, 0.05)",
          borderRadius: "8px",
          overflowX: "auto",
          color: "#e2e8f0",
        }}
      >
        {content}
      </Box>
    }
  >
    <LazySyntaxHighlighter
      language={language}
      customStyle={{
        margin: 0,
        boxSizing: "border-box",
        minWidth: "max-content",
      }}
    >
      {content}
    </LazySyntaxHighlighter>
  </Suspense>
);

type MessageBlock =
  | { type: "text"; content: string }
  | { type: "code"; content: string; language: string };

const getMessageBlocks = (content: string): MessageBlock[] => {
  const blocks: MessageBlock[] = [];
  const codeFence = /```([\w+-]*)\s*\n?([\s\S]*?)```/g;
  let previousIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = codeFence.exec(content)) !== null) {
    if (match.index > previousIndex) {
      blocks.push({
        type: "text",
        content: content.slice(previousIndex, match.index),
      });
    }

    blocks.push({
      type: "code",
      language: match[1] || "text",
      content: match[2].trim(),
    });
    previousIndex = codeFence.lastIndex;
  }

  if (previousIndex < content.length || blocks.length === 0) {
    blocks.push({ type: "text", content: content.slice(previousIndex) });
  }

  return blocks;
};

// Custom markdown renderers — styled to match the app's dark theme
const markdownComponents: Components = {
  // Headings
  h1: ({ children }) => (
    <h1
      style={{
        color: "#e2e8f0",
        fontSize: "1.35em",
        fontWeight: 700,
        margin: "14px 0 6px",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        paddingBottom: "4px",
      }}
    >
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2
      style={{
        color: "#e2e8f0",
        fontSize: "1.18em",
        fontWeight: 700,
        margin: "12px 0 5px",
      }}
    >
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3
      style={{
        color: "#cbd5e1",
        fontSize: "1.05em",
        fontWeight: 600,
        margin: "10px 0 4px",
      }}
    >
      {children}
    </h3>
  ),
  // Paragraphs
  p: ({ children }) => (
    <p
      style={{
        margin: "4px 0 8px",
        lineHeight: 1.7,
        color: "inherit",
        overflowWrap: "anywhere",
        wordBreak: "break-word",
      }}
    >
      {children}
    </p>
  ),
  // Bold
  strong: ({ children }) => (
    <strong style={{ color: "#f1f5f9", fontWeight: 700 }}>{children}</strong>
  ),
  // Italic
  em: ({ children }) => (
    <em style={{ color: "#94a3b8", fontStyle: "italic" }}>{children}</em>
  ),
  // Unordered list
  ul: ({ children }) => (
    <ul style={{ paddingLeft: "20px", margin: "4px 0 8px", lineHeight: 1.7 }}>
      {children}
    </ul>
  ),
  // Ordered list
  ol: ({ children }) => (
    <ol style={{ paddingLeft: "20px", margin: "4px 0 8px", lineHeight: 1.7 }}>
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li style={{ marginBottom: "3px", color: "inherit" }}>{children}</li>
  ),
  // Inline code
  code: ({ children, className }) => {
    // Block code fences are handled separately above; this handles inline `code`
    const isBlock = className?.startsWith("language-");
    if (isBlock) return <code className={className}>{children}</code>;
    return (
      <code
        style={{
          background: "rgba(139, 92, 246, 0.18)",
          border: "1px solid rgba(139, 92, 246, 0.3)",
          borderRadius: "4px",
          padding: "1px 5px",
          fontSize: "0.875em",
          fontFamily: "'Fira Code', 'Cascadia Code', monospace",
          color: "#a78bfa",
        }}
      >
        {children}
      </code>
    );
  },
  // Blockquote
  blockquote: ({ children }) => (
    <blockquote
      style={{
        borderLeft: "3px solid rgba(155, 81, 224, 0.6)",
        paddingLeft: "12px",
        margin: "8px 0",
        color: "#94a3b8",
        fontStyle: "italic",
      }}
    >
      {children}
    </blockquote>
  ),
  // Horizontal rule
  hr: () => (
    <hr
      style={{
        border: "none",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        margin: "12px 0",
      }}
    />
  ),
  // Links
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: "#60a5fa", textDecoration: "underline" }}
    >
      {children}
    </a>
  ),
};

const MessageContent = ({ content }: { content: string }) => (
  <>
    {getMessageBlocks(content).map((block, index) =>
      block.type === "code" ? (
        <Box
          key={index}
          sx={{
            maxWidth: "100%",
            minWidth: 0,
            overflowX: "auto",
            borderRadius: "8px",
            my: 1,
          }}
        >
          <CodeBlock language={block.language} content={block.content} />
        </Box>
      ) : (
        <Box
          key={index}
          sx={{
            fontSize: "15px",
            lineHeight: 1.7,
            overflowWrap: "anywhere",
            wordBreak: "break-word",
            "& > *:first-of-type": { marginTop: 0 },
            "& > *:last-child": { marginBottom: 0 },
          }}
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={markdownComponents}
          >
            {block.content}
          </ReactMarkdown>
        </Box>
      ),
    )}
  </>
);

const TypingDots = () => (
  <Box sx={{ display: "flex", alignItems: "center", gap: "6px", py: "6px" }}>
    <span className="typing-dot" />
    <span className="typing-dot" />
    <span className="typing-dot" />
  </Box>
);

const ChatItem = ({
  content,
  role,
  isLoading,
}: {
  content: string;
  role: "user" | "assistant";
  isLoading?: boolean;
}) => {
  const auth = useAuth();
  const isAssistant = role === "assistant";

  return (
    <Box
      sx={{
        display: "flex",
        p: 2,
        background: isAssistant
          ? "rgba(15, 23, 42, 0.65)"
          : "linear-gradient(135deg, rgba(27, 161, 227, 0.2) 0%, rgba(155, 81, 224, 0.25) 100%)",
        gap: 2,
        borderRadius: "8px",
        my: 1,
        minWidth: 0,
        maxWidth: "100%",
        boxShadow: isAssistant
          ? "0px 4px 15px rgba(0, 0, 0, 0.2)"
          : "0px 4px 20px rgba(155, 81, 224, 0.15)",
      }}
    >
      <Avatar
        sx={{
          ml: 0,
          flexShrink: 0,
          background: isAssistant
            ? "rgba(15, 23, 42, 0.9)"
            : "linear-gradient(135deg, #1ba1e3, #9b51e0)",
          border: isAssistant ? "1px solid rgba(155, 81, 224, 0.5)" : "none",
          color: "white",
          fontWeight: 700,
        }}
      >
        {isAssistant ? (
          <img src="gemini.svg" alt="assistant" width="26" />
        ) : (
          <>
            {auth?.user?.name[0]}
            {auth?.user?.name.split(" ")[1]?.[0]}
          </>
        )}
      </Avatar>
      <Box sx={{ minWidth: 0, flex: 1, paddingTop: 1 }}>
        {isLoading ? <TypingDots /> : <MessageContent content={content} />}
      </Box>
    </Box>
  );
};

export default ChatItem;
