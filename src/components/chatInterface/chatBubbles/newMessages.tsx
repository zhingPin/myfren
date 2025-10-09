"use client";
import React, { useContext } from "react";
import { ChatContext } from "@/context/chat/chatProvider";
import styles from "./chatBubbles.module.css";
import { renderButton, renderImage, renderMarkdown } from "./renderContent";

const NewMessages = () => {
    const chat = useContext(ChatContext);
    // const containerRef = useRef<HTMLDivElement>(null);

    if (!chat) return null;

    const { newMessages } = chat;

    if (newMessages.length === 0) return null;

    return (
        < >
            {newMessages.length > 0 && newMessages.map((msg, index) => (
                <div
                    key={msg._id || index}
                    className={`${styles.message} ${msg.sender === "user" ? styles.user : styles.ai}`}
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
            ))}
        </>
    );
};

export default NewMessages;
