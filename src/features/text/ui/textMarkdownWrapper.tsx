import ReactMarkDown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import { TextSpoiler } from "./textSpoiler";
import { cn } from "@/shared";
import { FC } from "react";
import { processContent } from "../libs/processText";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import hljs from "highlight.js";
import { Copy } from "lucide-react";

export const TextMarkdownWrapper: FC<{ content: string }> = ({ content }) => {
  const processedContent = processContent(content);

  return (
    <ReactMarkDown
      remarkPlugins={[remarkGfm, remarkBreaks]}
      rehypePlugins={[rehypeRaw]}
      components={{
        u: ({ node, ...props }) => (
          <span style={{ textDecoration: "underline" }} {...props} />
        ),
        p: ({ node, ...props }) => (
          // <div className="whitespace-pre-wrap" {...props} />
          <div {...props} />
        ),
        strong: ({ node, ...props }) => (
          <strong className="font-bold" {...props} />
        ),
        em: ({ node, ...props }) => <em className="italic" {...props} />,
        del: ({ node, ...props }) => (
          <del className="line-through" {...props} />
        ),
        code: ({ node, className, children, ...props }) => {
          const { ref, style, ...safeProps } = props;
          const cleanCodeString = (str: string): string => {
            let cleaned = str.trim();

            const fenceRegex = /^(```+|`+)([\s\S]*?)\1$/;
            const match = cleaned.match(fenceRegex);

            if (match) {
              cleaned = match[2].trim();
            }

            return cleaned;
          };

          const codeString = cleanCodeString(String(children));

          const autoDetected = hljs.highlightAuto(codeString);
          const language = autoDetected.language || "text";

          if (!autoDetected.language) {
            return (
              <div className="relative my-2 bg-gray-800 rounded-md overflow-hidden">
                <div className="flex justify-between items-center bg-gray-700 px-3 py-1">
                  <span className="text-xs text-gray-400 font-mono">
                    plain text
                  </span>
                  <button
                    className="text-gray-400 hover:text-white transition-colors"
                    title="Copy to clipboard"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
                <pre className="p-4 overflow-x-auto font-mono text-sm">
                  <code {...safeProps}>{codeString}</code>
                </pre>
              </div>
            );
          }

          return (
            <div className="relative my-4 w-full max-w-full rounded-md overflow-hidden bg-gray-800">
              <div className="flex justify-between items-center bg-indigo-600/70 px-3 py-2">
                <span className="text-xs text-gray-200 font-mono truncate">
                  {language}
                </span>
                <button
                  className="text-gray-300 hover:text-white transition-colors"
                  title="Copy to clipboard"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <SyntaxHighlighter
                  style={oneDark}
                  language={language}
                  PreTag="div"
                  wrapLines={true}
                  wrapLongLines={true}
                  customStyle={{
                    margin: 0,
                    padding: "1rem",
                    background: "#202024",
                    fontSize: "0.875rem",
                    lineHeight: "1.5",
                    minWidth: "fit-content",
                  }}
                  codeTagProps={{
                    className: "font-mono",
                    style: {
                      wordBreak: "break-word",
                      whiteSpace: "pre-wrap",
                    },
                  }}
                  {...safeProps}
                >
                  {codeString}
                </SyntaxHighlighter>
              </div>
            </div>
          );
        },
        pre: ({ children }) => {
          return <>{children}</>;
        },
        br: ({ node, ...props }) => <br {...props} />,
        span: ({ node, className, children, style, ...props }) => {
          if (className?.includes("spoiler")) {
            return <TextSpoiler>{children}</TextSpoiler>;
          }
          return (
            <span
              className={cn(className, "whitespace-pre-wrap")}
              style={style}
              {...props}
            >
              {children}
            </span>
          );
        },
        a: ({ node, href, children, ...props }) => {
          const isValidUrl = href && /^https?:\/\//i.test(href);

          return (
            <a
              href={isValidUrl ? href : "#"}
              className={cn(
                "text-blue-500 hover:underline hover:text-blue-400 transition-colors",
                "whitespace-pre-wrap",
                !isValidUrl && "cursor-not-allowed opacity-50"
              )}
              target={isValidUrl ? "_blank" : undefined}
              rel={isValidUrl ? "noopener noreferrer" : undefined}
              onClick={(e) => {
                if (!isValidUrl) {
                  e.preventDefault();
                }
              }}
              title={isValidUrl ? href : "Invalid URL"}
              {...props}
            >
              {children}
            </a>
          );
        },
      }}
    >
      {processedContent}
    </ReactMarkDown>
  );
};
