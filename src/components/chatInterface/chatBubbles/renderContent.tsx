import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { dracula } from "react-syntax-highlighter/dist/esm/styles/prism";
import Image from "next/image";

export const renderMarkdown = (value: string, key: number) => (
    <ReactMarkdown
        key={key}
        remarkPlugins={[remarkGfm]}
        components={{
            code({ className, children, ...props }) {
                const match = /language-(\w+)/.exec(className ?? "");
                return match ? (
                    <SyntaxHighlighter language={match[1]} style={dracula} PreTag="div">
                        {String(children).replace(/\n$/, "")}
                    </SyntaxHighlighter>
                ) : (
                    <code className={className || ""} {...props}>
                        {children}
                    </code>
                );
            },
            ul({ children, ...props }) {
                return <ul style={{ paddingLeft: "0rem" }} {...props}>{children}</ul>;
            },
            ol({ children, ...props }) {
                return <ol style={{ paddingLeft: "0rem" }} {...props}>{children}</ol>;
            },
            li({ children, ...props }) {
                return <li style={{ marginBottom: "0rem" }} {...props}>{children}</li>;
            },
        }}
    >
        {value}
    </ReactMarkdown>
);

export const renderImage = (url: string, alt: string = "Image", key: number) => (
    <Image
        key={key}
        src={url}
        alt={alt}
        style={{ maxWidth: "100%", borderRadius: "8px", margin: "10px 0" }}
    />
);

export const renderButton = (label: string, action: string, key: number) => (
    <button
        key={key}
        onClick={() => console.log(`Action: ${action}`)}
        style={{
            padding: "8px 16px",
            background: "#222",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            margin: "10px 0",
        }}
    >
        {label}
    </button>
);

