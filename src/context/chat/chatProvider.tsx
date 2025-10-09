"use client";

import { pollLoop } from "@/actions/api-actions";
import { createContext, FC, useCallback, useRef, useState } from "react";

export const ChatContext = createContext<ChatContextType | null>(null);

export const ChatProvider: FC<ChatProviderProps> = ({ children, initialMessages = [], threadId }) => {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [newMessages, setNewMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [currentContent, setCurrentContent] = useState("");

    const isPollingRef = useRef(false);

    const addNewMessage = (msg: Message) => setNewMessages((prev) => [...prev, msg]);

    /** Poll assistant using a backend-confirmed runId */
    const sendAndPoll = useCallback(
        async (runId: string) => {
            if (isPollingRef.current) return;
            if (!runId) return;

            isPollingRef.current = true;
            setIsLoading(true);

            try {
                const assistantResponse = await pollLoop(threadId, runId); // pass runId
                if (assistantResponse) addNewMessage(assistantResponse);
            } catch (err) {
                console.error("[ChatProvider] Polling error:", err);
            } finally {
                isPollingRef.current = false;
                setIsLoading(false);
                setCurrentContent("");
            }
        },
        [threadId]
    );

    return (
        <ChatContext.Provider
            value={{
                messages,
                newMessages,
                setMessages,
                setNewMessages,
                addNewMessage,
                isLoading,
                setIsLoading,
                setCurrentContent,
                sendAndPoll,
            }}
        >
            {children}
        </ChatContext.Provider>
    );
};
