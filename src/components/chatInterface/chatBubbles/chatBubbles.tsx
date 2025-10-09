"use client";
import styles from "./chatBubbles.module.css";
import MessageEnd from "./messageEnd";
import NewMessages from "./newMessages";
import { renderButton, renderImage, renderMarkdown } from "./renderContent";

const ChatBubbles: React.FC<ChatBubblesProps> = ({ messages }) => {
    return (
        <div className={styles.chatContainer}>
            <h2>Chat</h2>
            {messages.length === 0 ? (
                <p>No messages found.</p>
            ) : (
                messages.map((msg, index) => (
                    <div
                        key={msg._id || index}
                        // className={`${styles.message} ${msg.sender === "assistant" ? styles.ai : styles.user
                        className={`${styles.message} ${msg.sender === "user" ? styles.user : styles.ai

                            }`}
                    >
                        {msg.content.map((chunk, i) => {
                            switch (chunk.type) {
                                case "text":
                                    return chunk.text?.value ? renderMarkdown(chunk.text.value, i) : null;
                                case "image":
                                    return chunk.image?.url ? renderImage(chunk.image.url, chunk.image.alt, i) : null;
                                case "button":
                                    return chunk.button?.label
                                        ? renderButton(chunk.button.label, chunk.button.action, i)
                                        : null;
                                default:
                                    return null;
                            }
                        })}
                    </div>
                ))
            )}
            {/* Client-side live updates */}
            <MessageEnd messages={messages} />
            <NewMessages />

        </div>
    );
};

export default ChatBubbles;
